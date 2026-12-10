import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import {
  Check,
  Copy,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CHANDRAGIRI_WARDS,
  CONSULTATION_TOPICS,
  type ResidentSubmission,
} from '../data/civicProfile';
import { getCivicData } from '../data/getCivicData';
import { getUiStrings } from '../data/uiStrings';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';

const ADMIN_EMAIL = 'lnamaharjan23@gmail.com';

interface FirestoreSubmissionDoc {
  authorUid: string;
  authorName: string;
  mode: 'Volunteer' | 'Feedback';
  ward: string;
  topic: string;
  message: string;
  createdAt?: Timestamp | null;
}

export function TownHallSection() {
  const { lang } = useLanguage();
  const t = getUiStrings(lang);
  const civic = getCivicData(lang);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [liveSubmissions, setLiveSubmissions] = useState<ResidentSubmission[] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  // Portfolio inquiry form state
  const [formMode, setFormMode] = useState<'Volunteer' | 'Feedback'>('Feedback');
  const [residentName, setResidentName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [ward, setWard] = useState('Ward 13');
  const [topic, setTopic] = useState(CONSULTATION_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(null);

  // Signed-in inquiry filter state
  const [filterWard, setFilterWard] = useState<string>('All');
  const [filterMode, setFilterMode] = useState<'All' | 'Feedback' | 'Volunteer'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Inline edit state for authenticated entries
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState<'Volunteer' | 'Feedback'>('Feedback');
  const [editWard, setEditWard] = useState('Ward 13');
  const [editTopic, setEditTopic] = useState(CONSULTATION_TOPICS[0]);
  const [editMessage, setEditMessage] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  if (fatalError) {
    throw fatalError;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser?.displayName) {
        setResidentName((prev) => prev || currentUser.displayName || '');
      }
      if (!currentUser) {
        setLiveSubmissions(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user || !user.emailVerified) {
      return;
    }

    const isAdminUser = user.email === ADMIN_EMAIL;
    const submissionsQuery = isAdminUser
      ? collection(db, 'submissions')
      : query(collection(db, 'submissions'), where('authorUid', '==', user.uid));

    const unsubscribe = onSnapshot(
      submissionsQuery,
      (snapshot) => {
        const loaded: (ResidentSubmission & { _sortMs: number })[] = snapshot.docs.map(
          (docSnap) => {
            const data = docSnap.data() as FirestoreSubmissionDoc;
            const createdMs = data.createdAt?.toMillis?.() ?? Date.now();
            return {
              id: docSnap.id,
              authorUid: data.authorUid,
              mode: data.mode,
              residentName: data.authorName,
              ward: data.ward,
              topic: data.topic,
              message: data.message,
              submittedAt: data.createdAt
                ? data.createdAt.toDate().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : t.townHall.justNow,
              _sortMs: createdMs,
            };
          }
        );

        loaded.sort((a, b) => b._sortMs - a._sortMs);
        setLiveSubmissions(loaded.map(({ _sortMs: _, ...rest }) => rest));
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'submissions');
        } catch (err) {
          setFatalError(err instanceof Error ? err : new Error(String(err)));
        }
      }
    );

    return () => unsubscribe();
  }, [user, t.townHall.justNow]);

  const submissions = useMemo(() => {
    return user && liveSubmissions !== null ? liveSubmissions : [];
  }, [user, liveSubmissions]);

  const handleCopy = async (field: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((curr) => (curr === field ? null : curr));
      }, 2000);
    } catch {
      // Clipboard unavailable in restricted browser context; link remains clickable
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setConfirmationMessage(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to sign in with Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setErrorMessage(t.townHall.errSignInFailed);
      }
    }
  };

  const handleSignOut = async () => {
    setErrorMessage(null);
    setConfirmationMessage(null);
    setEditingId(null);
    setConfirmDeleteId(null);
    await signOut(auth);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setConfirmationMessage(null);

    if (!user) {
      setErrorMessage(t.townHall.errSignInFirst);
      return;
    }

    const trimmedName = residentName.trim();
    const trimmedContact = contactInfo.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setErrorMessage(t.townHall.errName);
      return;
    }
    if (trimmedContact.length > 120) {
      setErrorMessage(t.townHall.errContact);
      return;
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > 1000) {
      setErrorMessage(
        formMode === 'Volunteer' ? t.townHall.errMessageVolunteer : t.townHall.errMessageFeedback
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const submissionRef = doc(collection(db, 'submissions'));
      const contactRef = doc(db, 'submissions', submissionRef.id, 'private', 'contact');
      const batch = writeBatch(db);

      batch.set(submissionRef, {
        authorUid: user.uid,
        authorName: trimmedName,
        mode: formMode,
        ward,
        topic,
        message: trimmedMessage,
        createdAt: serverTimestamp(),
      });

      batch.set(contactRef, {
        authorUid: user.uid,
        contactInfo: trimmedContact,
        createdAt: serverTimestamp(),
      });

      await batch.commit();

      setContactInfo('');
      setMessage('');
      setConfirmationMessage(
        t.townHall.confirmSaved(
          trimmedName,
          formMode === 'Volunteer' ? t.townHall.modeLabelVolunteer : t.townHall.modeLabelFeedback,
          civic.formatWard(ward),
          civic.formatTopic(topic)
        )
      );
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'submissions');
      } catch (err) {
        setFatalError(err instanceof Error ? err : new Error(String(err)));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditing = (entry: ResidentSubmission) => {
    setConfirmDeleteId(null);
    setEditError(null);
    setEditingId(entry.id);
    setEditMode(entry.mode);
    setEditWard(entry.ward);
    setEditTopic(entry.topic);
    setEditMessage(entry.message);
  };

  const handleSaveEdit = async (submissionId: string) => {
    if (!user) return;
    const trimmed = editMessage.trim();
    if (trimmed.length < 10 || trimmed.length > 1000) {
      setEditError(
        editMode === 'Volunteer' ? t.townHall.errMessageVolunteer : t.townHall.errMessageFeedback
      );
      return;
    }

    setIsSavingEdit(true);
    setEditError(null);
    try {
      await updateDoc(doc(db, 'submissions', submissionId), {
        mode: editMode,
        ward: editWard,
        topic: editTopic,
        message: trimmed,
      });
      setEditingId(null);
      setConfirmationMessage(t.townHall.confirmUpdated);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `submissions/${submissionId}`);
      } catch (err) {
        setFatalError(err instanceof Error ? err : new Error(String(err)));
      }
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleDelete = async (submissionId: string) => {
    if (!user) return;
    setDeletingId(submissionId);
    try {
      await deleteDoc(doc(db, 'submissions', submissionId));
      setConfirmDeleteId(null);
      setConfirmationMessage(t.townHall.confirmDeleted);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `submissions/${submissionId}`);
      } catch (err) {
        setFatalError(err instanceof Error ? err : new Error(String(err)));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const visibleSubmissions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return submissions.filter((item) => {
      if (filterWard !== 'All' && item.ward !== filterWard) return false;
      if (filterMode !== 'All' && item.mode !== filterMode) return false;
      if (!q) return true;
      return (
        item.residentName.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        civic.formatTopic(item.topic).toLowerCase().includes(q)
      );
    });
  }, [civic, filterMode, filterWard, searchTerm, submissions]);

  const hasActiveFilters = filterWard !== 'All' || filterMode !== 'All' || searchTerm.trim() !== '';

  return (
    <section
      id="contact"
      className="border-t border-[#E2DDD2] bg-[#F2EFE8] py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Portfolio Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#A62639]">
              {t.townHall.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#13294B] text-balance">
              {t.townHall.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#464B54]">{t.townHall.summary}</p>

            <dl className="mt-8 divide-y divide-[#CFC7B6] border-y border-[#CFC7B6] text-sm">
              <div className="flex items-start gap-3.5 py-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B6F]" aria-hidden="true" />
                <div className="flex-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                    {t.townHall.phoneLabel}
                  </dt>
                  <dd className="mt-1 space-y-1 font-mono text-sm tabular-nums text-[#15181C]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={civic.contactChannels.phoneHref}
                        className="font-medium hover:text-[#1B3B6F] hover:underline"
                      >
                        {civic.contactChannels.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', '+977-9851036285')}
                        className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#CFC7B6] bg-white px-2 py-0.5 font-sans text-[11px] font-semibold text-[#13294B] transition-colors hover:border-[#1B3B6F]"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="h-3 w-3 text-[#14532D]" aria-hidden="true" />
                            <span>{t.townHall.copiedLabel}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>{t.townHall.copyLabel}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <span className="block font-sans text-xs text-[#545963]">
                      {civic.contactChannels.officeHours}
                    </span>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B6F]" aria-hidden="true" />
                <div className="flex-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                    {t.townHall.emailLabel}
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${civic.contactChannels.email}`}
                      className="font-medium text-[#15181C] hover:text-[#1B3B6F] hover:underline break-all"
                    >
                      {civic.contactChannels.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', civic.contactChannels.email)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#CFC7B6] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#13294B] transition-colors hover:border-[#1B3B6F] shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3 w-3 text-[#14532D]" aria-hidden="true" />
                          <span>{t.townHall.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>{t.townHall.copyLabel}</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B6F]"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                    {t.townHall.messagingLabel}
                  </dt>
                  <dd className="mt-2.5 flex flex-wrap gap-2.5">
                    <a
                      href={civic.contactChannels.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#1B3B6F] bg-white px-4 py-2 text-xs font-semibold text-[#1B3B6F] transition-colors hover:bg-[#1B3B6F] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
                    >
                      {t.townHall.whatsappBtn}
                    </a>
                    <a
                      href={civic.contactChannels.viberHref}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#CFC7B6] bg-white px-4 py-2 text-xs font-semibold text-[#13294B] transition-colors hover:border-[#1B3B6F] hover:text-[#1B3B6F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
                    >
                      {t.townHall.viberBtn}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B6F]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                    {t.townHall.addressLabel}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#15181C]">
                    {civic.contactChannels.officeLocation}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Share2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B6F]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                    {t.townHall.socialsLabel}
                  </dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#1B3B6F]">
                    {civic.contactChannels.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-[#CFC7B6] underline-offset-4 hover:text-[#A62639] hover:decoration-[#A62639] whitespace-nowrap"
                      >
                        {social.label}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Column: Direct Portfolio Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2DDD2] bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#A62639]">
                    {t.townHall.formKicker}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#13294B]">
                    {formMode === 'Volunteer'
                      ? t.townHall.formHeadingVolunteer
                      : t.townHall.formHeadingFeedback}
                  </h3>
                </div>

                {/* Inquiry Type Switcher */}
                <div
                  role="group"
                  aria-label={t.townHall.formKicker}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2DDD2] bg-[#FAF8F3] p-1 self-start sm:self-auto"
                >
                  {(['Feedback', 'Volunteer'] as const).map((mode) => {
                    const isActive = formMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setFormMode(mode);
                          setErrorMessage(null);
                          setConfirmationMessage(null);
                        }}
                        className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                          isActive
                            ? 'bg-[#1B3B6F] text-white'
                            : 'text-[#464B54] hover:text-[#13294B]'
                        }`}
                      >
                        {mode === 'Volunteer' ? t.townHall.modeVolunteer : t.townHall.modeFeedback}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Google Sign-In Status */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2DDD2] bg-[#FAF8F3] px-4 py-3">
                {user ? (
                  <>
                    <div className="text-xs text-[#373D47]">
                      {t.townHall.signedInAs}{' '}
                      <span className="font-semibold text-[#13294B]">
                        {user.displayName || user.email}
                      </span>
                      {user.email === ADMIN_EMAIL && (
                        <span className="ml-2 font-mono font-medium text-[#85580A]">
                          {t.townHall.adminBadge}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-[#CFC7B6] bg-white px-3 py-1 text-xs font-semibold text-[#13294B] transition-colors hover:border-[#1B3B6F] hover:text-[#1B3B6F] whitespace-nowrap shrink-0"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.townHall.signOut}
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-xs leading-relaxed text-[#464B54]">
                      {t.townHall.signInPrompt}
                    </p>
                    <button
                      type="button"
                      disabled={!authReady}
                      onClick={handleGoogleSignIn}
                      className="inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg bg-[#1B3B6F] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#13294B] disabled:opacity-60 whitespace-nowrap shrink-0"
                    >
                      {t.townHall.signInBtn}
                    </button>
                  </>
                )}
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="resident-name"
                      className="block text-xs font-semibold text-[#13294B]"
                    >
                      {t.townHall.nameLabel}
                    </label>
                    <input
                      id="resident-name"
                      type="text"
                      maxLength={80}
                      value={residentName}
                      onChange={(e) => setResidentName(e.target.value)}
                      placeholder={t.townHall.namePlaceholder}
                      className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[#CFC7B6] bg-[#FAF8F3] px-3 py-2 text-sm text-[#15181C] placeholder:text-[#868B94] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="resident-contact"
                      className="block text-xs font-semibold text-[#13294B]"
                    >
                      {t.townHall.contactLabel}
                    </label>
                    <input
                      id="resident-contact"
                      type="text"
                      maxLength={120}
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder={t.townHall.contactPlaceholder}
                      className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[#CFC7B6] bg-[#FAF8F3] px-3 py-2 text-sm text-[#15181C] placeholder:text-[#868B94] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="resident-topic"
                      className="block text-xs font-semibold text-[#13294B]"
                    >
                      {formMode === 'Volunteer'
                        ? t.townHall.topicLabelVolunteer
                        : t.townHall.topicLabelFeedback}
                    </label>
                    <select
                      id="resident-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[#CFC7B6] bg-[#FAF8F3] px-3 py-2 text-sm text-[#15181C] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
                    >
                      {CONSULTATION_TOPICS.map((topicKey) => (
                        <option key={topicKey} value={topicKey}>
                          {civic.formatTopic(topicKey)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="resident-ward"
                      className="block text-xs font-semibold text-[#13294B]"
                    >
                      {t.townHall.wardLabel}
                    </label>
                    <select
                      id="resident-ward"
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[#CFC7B6] bg-[#FAF8F3] px-3 py-2 text-sm text-[#15181C] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
                    >
                      {CHANDRAGIRI_WARDS.map((w) => (
                        <option key={w} value={w}>
                          {civic.formatWard(w)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="resident-message"
                      className="block text-xs font-semibold text-[#13294B]"
                    >
                      {formMode === 'Volunteer'
                        ? t.townHall.messageLabelVolunteer
                        : t.townHall.messageLabelFeedback}
                    </label>
                    <span className="font-mono text-[11px] tabular-nums text-[#545963]">
                      {message.trim().length} / 1000 {t.townHall.charCountSuffix}
                    </span>
                  </div>
                  <textarea
                    id="resident-message"
                    rows={4}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      formMode === 'Volunteer'
                        ? t.townHall.messagePlaceholderVolunteer
                        : t.townHall.messagePlaceholderFeedback
                    }
                    className="mt-1.5 block w-full rounded-lg border border-[#CFC7B6] bg-[#FAF8F3] px-3.5 py-2.5 text-sm leading-relaxed text-[#15181C] placeholder:text-[#868B94] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-lg border border-[#991B1B]/25 bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
                  >
                    {t.townHall.errorPrefix} {errorMessage}
                  </div>
                )}

                {confirmationMessage && (
                  <div
                    role="status"
                    className="rounded-lg border border-[#14532D]/25 bg-[#F0FDF4] px-3.5 py-2.5 text-xs font-medium text-[#14532D]"
                  >
                    {t.townHall.confirmPrefix} {confirmationMessage}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#545963]">{t.townHall.privacyNote}</p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#1B3B6F] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#13294B] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
                  >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    {isSubmitting
                      ? t.townHall.savingBtn
                      : formMode === 'Volunteer'
                        ? t.townHall.submitVolunteerBtn
                        : t.townHall.submitFeedbackBtn}
                  </button>
                </div>
              </form>

              {/* Saved Inquiries History — Displayed Only for Signed-In Users */}
              {user && liveSubmissions !== null && (
                <div className="mt-8 border-t border-[#E2DDD2] pt-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                      {user.email === ADMIN_EMAIL
                        ? `${t.townHall.listAdmin} (${visibleSubmissions.length})`
                        : `${t.townHall.listUser} (${visibleSubmissions.length})`}
                    </h4>

                    {submissions.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="relative">
                          <Search
                            className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#545963]"
                            aria-hidden="true"
                          />
                          <input
                            type="search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder={t.townHall.searchSubmissionsPlaceholder}
                            aria-label={t.townHall.searchSubmissionsPlaceholder}
                            className="min-h-[36px] w-44 rounded-md border border-[#E2DDD2] bg-[#FAF8F3] pr-7 pl-8 text-xs text-[#15181C] placeholder:text-[#868B94] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
                          />
                          {searchTerm && (
                            <button
                              type="button"
                              onClick={() => setSearchTerm('')}
                              aria-label={t.townHall.resetSubmissionsFilter}
                              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-[#545963] hover:text-[#13294B]"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>

                        <select
                          aria-label={t.townHall.modeFilterAll}
                          value={filterMode}
                          onChange={(e) =>
                            setFilterMode(e.target.value as 'All' | 'Feedback' | 'Volunteer')
                          }
                          className="min-h-[36px] rounded-md border border-[#E2DDD2] bg-[#FAF8F3] px-2.5 py-1 text-xs font-medium text-[#13294B] focus:border-[#1B3B6F] focus:outline-none"
                        >
                          <option value="All">{t.townHall.modeFilterAll}</option>
                          <option value="Feedback">{t.townHall.modeLabelFeedback}</option>
                          <option value="Volunteer">{t.townHall.modeLabelVolunteer}</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {visibleSubmissions.length === 0 ? (
                    <div className="mt-4 rounded-xl border border-[#E2DDD2] bg-[#FAF8F3] p-5 text-center">
                      <p className="text-sm text-[#545963]">
                        {t.townHall.emptyUserPrefix}{' '}
                        {filterWard === 'All' ? t.townHall.allWardsOption : civic.formatWard(filterWard)}{' '}
                        {t.townHall.emptyUserSuffix}
                      </p>
                      {hasActiveFilters && (
                        <button
                          type="button"
                          onClick={() => {
                            setFilterWard('All');
                            setFilterMode('All');
                            setSearchTerm('');
                          }}
                          className="mt-3 min-h-[34px] cursor-pointer rounded-md border border-[#CFC7B6] bg-white px-3 py-1 text-xs font-semibold text-[#13294B] hover:border-[#1B3B6F]"
                        >
                          {t.townHall.resetSubmissionsFilter}
                        </button>
                      )}
                    </div>
                  ) : (
                    <ul className="mt-4 divide-y divide-[#E2DDD2]">
                      {visibleSubmissions.slice(0, 8).map((entry) => {
                        const isEditingThis = editingId === entry.id;
                        const isConfirmingDelete = confirmDeleteId === entry.id;
                        const canManage = Boolean(user && entry.authorUid);
                        const editTopicsList = CONSULTATION_TOPICS.includes(editTopic)
                          ? CONSULTATION_TOPICS
                          : [editTopic, ...CONSULTATION_TOPICS];

                        return (
                          <li key={entry.id} className="py-4 first:pt-0 last:pb-0">
                            {isEditingThis ? (
                              <div className="space-y-3 rounded-xl border border-[#E2DDD2] bg-[#FAF8F3] p-4">
                                <div className="grid gap-2.5 sm:grid-cols-3">
                                  <select
                                    aria-label={t.townHall.modeFilterAll}
                                    value={editMode}
                                    onChange={(e) =>
                                      setEditMode(e.target.value as 'Feedback' | 'Volunteer')
                                    }
                                    className="min-h-[36px] rounded-md border border-[#CFC7B6] bg-white px-2.5 py-1 text-xs font-medium text-[#13294B]"
                                  >
                                    <option value="Feedback">{t.townHall.modeLabelFeedback}</option>
                                    <option value="Volunteer">{t.townHall.modeLabelVolunteer}</option>
                                  </select>
                                  <select
                                    aria-label={t.townHall.wardLabel}
                                    value={editWard}
                                    onChange={(e) => setEditWard(e.target.value)}
                                    className="min-h-[36px] rounded-md border border-[#CFC7B6] bg-white px-2.5 py-1 text-xs font-medium text-[#13294B]"
                                  >
                                    {CHANDRAGIRI_WARDS.map((w) => (
                                      <option key={w} value={w}>
                                        {civic.formatWard(w)}
                                      </option>
                                    ))}
                                  </select>
                                  <select
                                    aria-label={t.townHall.topicLabelFeedback}
                                    value={editTopic}
                                    onChange={(e) => setEditTopic(e.target.value)}
                                    className="min-h-[36px] rounded-md border border-[#CFC7B6] bg-white px-2.5 py-1 text-xs font-medium text-[#13294B]"
                                  >
                                    {editTopicsList.map((topicKey) => (
                                      <option key={topicKey} value={topicKey}>
                                        {civic.formatTopic(topicKey)}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <textarea
                                  rows={3}
                                  maxLength={1000}
                                  value={editMessage}
                                  onChange={(e) => setEditMessage(e.target.value)}
                                  className="block w-full rounded-lg border border-[#CFC7B6] bg-white px-3 py-2 text-sm text-[#15181C] focus:border-[#1B3B6F] focus:outline-none"
                                />

                                {editError && (
                                  <p role="alert" className="text-xs font-medium text-[#991B1B]">
                                    {editError}
                                  </p>
                                )}

                                <div className="flex flex-wrap items-center justify-end gap-2">
                                  <button
                                    type="button"
                                    disabled={isSavingEdit}
                                    onClick={() => setEditingId(null)}
                                    className="min-h-[34px] cursor-pointer rounded-md border border-[#CFC7B6] bg-white px-3 py-1 text-xs font-semibold text-[#464B54] hover:text-[#13294B]"
                                  >
                                    {t.townHall.cancelBtn}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isSavingEdit}
                                    onClick={() => handleSaveEdit(entry.id)}
                                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md bg-[#1B3B6F] px-3.5 py-1 text-xs font-semibold text-white hover:bg-[#13294B] disabled:opacity-60"
                                  >
                                    {isSavingEdit && (
                                      <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                                    )}
                                    {t.townHall.saveEditBtn}
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-start justify-between gap-4">
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#545963]">
                                    <span className="font-semibold text-[#13294B]">
                                      {entry.residentName}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono font-semibold text-[#A62639]">
                                      {entry.mode === 'Volunteer'
                                        ? t.townHall.modeLabelVolunteer
                                        : t.townHall.modeLabelFeedback}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono font-medium text-[#1B3B6F]">
                                      {civic.formatWard(entry.ward)}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>{civic.formatTopic(entry.topic)}</span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono tabular-nums">
                                      {entry.submittedAt}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-sm leading-relaxed text-[#373D47]">
                                    {entry.message}
                                  </p>
                                </div>

                                {canManage && (
                                  <div className="flex shrink-0 items-center gap-1">
                                    {isConfirmingDelete ? (
                                      <div className="flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          disabled={deletingId === entry.id}
                                          onClick={() => handleDelete(entry.id)}
                                          className="min-h-[30px] cursor-pointer rounded bg-[#991B1B] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#7F1D1D] disabled:opacity-50 whitespace-nowrap"
                                        >
                                          {t.townHall.confirmRemoveBtn}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteId(null)}
                                          className="min-h-[30px] cursor-pointer rounded border border-[#E2DDD2] bg-white px-2 py-1 text-[11px] font-semibold text-[#464B54]"
                                        >
                                          {t.townHall.cancelBtn}
                                        </button>
                                      </div>
                                    ) : (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => startEditing(entry)}
                                          aria-label={`${t.townHall.editBtn} ${entry.residentName}`}
                                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#545963] transition-colors hover:bg-[#FAF8F3] hover:text-[#1B3B6F]"
                                        >
                                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteId(entry.id)}
                                          aria-label={`${t.townHall.removeAria} ${entry.residentName}`}
                                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#545963] transition-colors hover:bg-[#FAF8F3] hover:text-[#991B1B]"
                                        >
                                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                                        </button>
                                      </>
                                    )}
                                  </div>
                                )}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
