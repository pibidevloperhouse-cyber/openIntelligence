'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import StatusBadge from '@/components/StatusBadge';
import WhatsAppVotingCampaign from '@/components/WhatsAppVotingCampaign';
import { studentRegistrationFields, studentRegistrationValue } from '@/lib/student-registration-fields';
import './admin.css';

const TABS = ['overview', 'pending', 'resources', 'events', 'users', 'contributors', 'settings'];

// ─── Reusable UI Components ───────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {label}
      </label>
      {children}

    </div>
  );
}

// Reusable Button to eliminate repetitive inline styles
function Btn({ children, onClick, variant = 'primary', type = 'button', disabled, style }) {
  const baseStyle = {
    padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600,
    cursor: 'pointer', transition: 'all 0.2s ease', display: 'inline-flex',
    alignItems: 'center', justifyContent: 'center', gap: '6px', border: '1px solid transparent',
    opacity: disabled ? 0.6 : 1, pointerEvents: disabled ? 'none' : 'auto'
  };

  const variants = {
    primary: { background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', color: '#fff', border: 'none' },
    success: { background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.3)' },
    danger: { background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' },
    outline: { background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--border)' },
    warning: { background: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.3)' }
  };

  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{ ...baseStyle, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

function CustomMobileDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const options = [
    { value: 'select', label: 'All Outcomes' },
    { value: 'pending', label: 'Pending' },
    { value: 'complete', label: 'Completed' }
  ];

  const selectedOpt = options.find(o => o.value === value);

  return (
    <div style={{ position: 'relative', width: '200px' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '8px 14px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)',
          color: '#ffffff',
          fontSize: '0.85rem',
          fontWeight: 600,
          cursor: 'pointer',
          boxShadow: '0 4px 10px rgba(31, 111, 178, 0.2)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: isOpen ? 51 : 'auto'
        }}
      >
        <span>{selectedOpt ? selectedOpt.label : 'All Outcomes'}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '6px',
          background: '#ffffff',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
          zIndex: 51,
          overflow: 'hidden'
        }}>
          {options.map(opt => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              style={{
                padding: '10px 14px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: value === opt.value ? 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' : 'transparent',
                color: value === opt.value ? '#ffffff' : '#64748b',
                transition: 'all 0.2s ease',
                borderBottom: opt.value !== 'complete' ? '1px solid var(--border)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (value !== opt.value) {
                  e.target.style.background = 'var(--bg-secondary)';
                }
              }}
              onMouseLeave={(e) => {
                if (value !== opt.value) {
                  e.target.style.background = 'transparent';
                }
              }}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 50 }}
        />
      )}
    </div>
  );
}

function ResourceMobileDropdown({ value, onChange, allResources, pending }) {
  const [isOpen, setIsOpen] = useState(false);

  const options = ['pending', 'approved', 'featured', 'rejected', 'all'].map(tab => {
    const count = tab === 'all' ? allResources.length :
      tab === 'pending' ? pending.length :
        allResources.filter(r => r.status === tab.toUpperCase()).length;

    return {
      value: tab,
      label: tab === 'all' ? `All (${count})` :
        tab === 'pending' ? `Pending Review (${count})` :
          `${tab.charAt(0).toUpperCase() + tab.slice(1)} (${count})`
    };
  });

  const selectedOpt = options.find(o => o.value === value);

  return (
    <div style={{ position: 'relative', width: '100%', marginBottom: '1rem' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '10px 16px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)',
          color: '#ffffff',
          fontSize: '0.9rem',
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: '0 4px 10px rgba(31, 111, 178, 0.2)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: isOpen ? 51 : 'auto'
        }}
      >
        <span>{selectedOpt ? selectedOpt.label : 'Select...'}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '6px',
          background: '#ffffff',
          border: '1px solid var(--border)',
          borderRadius: '10px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          zIndex: 51,
          overflow: 'hidden'
        }}>
          {options.map((opt, i) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              style={{
                padding: '12px 16px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: value === opt.value ? 'rgba(31, 111, 178, 0.08)' : 'transparent',
                color: value === opt.value ? '#1f6fb2' : '#64748b',
                transition: 'all 0.2s ease',
                borderBottom: i < options.length - 1 ? '1px solid var(--border)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (value !== opt.value) {
                  e.target.style.background = 'linear-gradient(135deg, rgba(31,111,178,0.1), rgba(46,196,182,0.1))';
                  e.target.style.color = '#1f6fb2';
                }
              }}
              onMouseLeave={(e) => {
                if (value !== opt.value) {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#64748b';
                }
              }}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 50 }}
        />
      )}
    </div>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [resourceTab, setResourceTab] = useState('pending'); // 'all', 'pending', 'approved', 'rejected', 'featured'
  const [eventTab, setEventTab] = useState('upcoming'); // 'upcoming' or 'past'
  const [eventSearch, setEventSearch] = useState('');
  const [outcomeFilter, setOutcomeFilter] = useState('select'); // 'select', 'pending', 'complete'
  const [currentTime, setCurrentTime] = useState(new Date());

  // Data
  const [stats, setStats] = useState({});
  const [pending, setPending] = useState([]);
  const [allResources, setAllResources] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [users, setUsers] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [expandedRegs, setExpandedRegs] = useState({});

  // Student Registrations (2026 Showcase Submissions)
  const [studentRegistrations, setStudentRegistrations] = useState([]);
  const [studentSearch, setStudentSearch] = useState('');
  const [studentStatusFilter, setStudentStatusFilter] = useState('ALL');
  const [studentCategoryFilter, setStudentCategoryFilter] = useState('ALL');
  const [viewingStudentProject, setViewingStudentProject] = useState(null);
  const [editingStudentProject, setEditingStudentProject] = useState(null);
  const [savingStudentProject, setSavingStudentProject] = useState(false);
  const [studentEditError, setStudentEditError] = useState('');
  const openStudentEditor = useCallback(dialog => dialog?.showModal(), []);
  const [studentProjectToDelete, setStudentProjectToDelete] = useState(null);
  const [studentProjectToTop10, setStudentProjectToTop10] = useState(null);
  const [studentActionLoading, setStudentActionLoading] = useState('');
  const [resendingEmailId, setResendingEmailId] = useState('');

  // Student Registration Lock (ON = Closed, OFF = Open)
  const [isRegistrationClosed, setIsRegistrationClosed] = useState(false);
  const [togglingRegistration, setTogglingRegistration] = useState(false);

  // Top 10 Showcase Button Visibility on Home Page (ON = Visible, OFF = Hidden)
  const [isTop10Active, setIsTop10Active] = useState(false);
  const [togglingTop10, setTogglingTop10] = useState(false);
  const [isFinalTop10Published, setIsFinalTop10Published] = useState(false);
  const [publishingFinalTop10, setPublishingFinalTop10] = useState(false);

  // Student Countdown Timer Deadline
  const [countdownDeadline, setCountdownDeadline] = useState('2026-11-21T23:59:59+05:30');
  const [deadlineInput, setDeadlineInput] = useState('2026-11-21T23:59');
  const [showDeadlineModal, setShowDeadlineModal] = useState(false);
  const [savingDeadline, setSavingDeadline] = useState(false);

  useEffect(() => {
    fetch('/api/student-projects/settings')
      .then(r => r.json())
      .then(d => {
        setIsFinalTop10Published(d.isFinalTop10Published === true);
        if (d && typeof d.isRegistrationClosed === 'boolean') {
          setIsRegistrationClosed(d.isRegistrationClosed);
        }
        if (d && typeof d.isTop10Active === 'boolean') {
          setIsTop10Active(d.isTop10Active);
        }
        if (d && d.countdownDeadline) {
          setCountdownDeadline(d.countdownDeadline);
          try {
            const dt = new Date(d.countdownDeadline);
            if (!isNaN(dt.getTime())) {
              const pad = (n) => String(n).padStart(2, '0');
              const localIso = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
              setDeadlineInput(localIso);
            }
          } catch {}
        }
      })
      .catch(() => {});
  }, []);

  const handleToggleRegistrationStatus = async () => {
    const nextVal = !isRegistrationClosed;
    setTogglingRegistration(true);
    try {
      const res = await fetch('/api/student-projects/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRegistrationClosed: nextVal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update registration status');

      setIsRegistrationClosed(nextVal);
      showToast(nextVal ? '🔴 Student registration is now CLOSED. Submissions are locked.' : '🟢 Student registration is now OPEN.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setTogglingRegistration(false);
    }
  };

  const handleToggleFinalTop10 = async () => {
    setPublishingFinalTop10(true);
    try {
      const nextValue = !isFinalTop10Published;
      const response = await fetch('/api/student-projects/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFinalTop10Published: nextValue }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not update Final Top 10');
      setIsFinalTop10Published(nextValue);
      showToast(nextValue ? 'Final Top 10 leaderboard buttons are visible.' : 'Final Top 10 leaderboard buttons are hidden.', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setPublishingFinalTop10(false);
    }
  };

  const handleToggleTop10Status = async () => {
    const nextVal = !isTop10Active;
    setTogglingTop10(true);
    try {
      const res = await fetch('/api/student-projects/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isTop10Active: nextVal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update Top 10 button setting');

      setIsTop10Active(nextVal);
      showToast(
        nextVal
          ? '🏆 Top 10 Showcase button is now ON and VISIBLE on the Home page!'
          : 'Top 10 Showcase button is now OFF and HIDDEN from the Home page.',
        'success'
      );
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setTogglingTop10(false);
    }
  };

  const handleSaveCountdownDeadline = async (val) => {
    const rawVal = val || deadlineInput;
    if (!rawVal) return;
    setSavingDeadline(true);
    try {
      const dt = new Date(rawVal);
      const toSave = isNaN(dt.getTime()) ? rawVal : dt.toISOString();

      const res = await fetch('/api/student-projects/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ countdownDeadline: toSave }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update countdown deadline');

      setCountdownDeadline(toSave);
      setShowDeadlineModal(false);
      showToast('⏱️ Live countdown deadline updated successfully!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSavingDeadline(false);
    }
  };

  // Project Voters Modal State & Handlers
  const [viewingVotersProject, setViewingVotersProject] = useState(null);
  const [projectVotersList, setProjectVotersList] = useState([]);
  const [loadingVoters, setLoadingVoters] = useState(false);
  const [voterSearchQuery, setVoterSearchQuery] = useState('');
  const [deletingVoteId, setDeletingVoteId] = useState('');
  const [voteToDelete, setVoteToDelete] = useState(null);

  const handleOpenProjectVoters = async (project) => {
    setViewingVotersProject(project);
    setLoadingVoters(true);
    setVoterSearchQuery('');
    try {
      const res = await fetch(`/api/admin/student-projects/votes?projectId=${project.id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load voters');
      if (data && Array.isArray(data.voters)) {
        setProjectVotersList(data.voters);
        if (project.id) {
          setStudentRegistrations(prev => prev.map(p =>
            p.id === project.id ? { ...p, votes_count: data.totalVotes } : p
          ));
          setViewingStudentProject(prev =>
            prev?.id === project.id ? { ...prev, votes_count: data.totalVotes } : prev
          );
        }
      } else {
        setProjectVotersList([]);
      }
    } catch (err) {
      console.error('Failed to load project voters:', err);
      showToast('Failed to load voters for this project', 'error');
      setProjectVotersList([]);
    } finally {
      setLoadingVoters(false);
    }
  };

  const handleConfirmDeleteVote = async () => {
    if (!voteToDelete) return;
    const voteId = voteToDelete.id;
    setDeletingVoteId(voteId);
    try {
      const res = await fetch('/api/admin/student-projects/votes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voteId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete vote');

      setProjectVotersList(prev => prev.filter(v => v.id !== voteId));
      setStudentRegistrations(prev =>
        prev.map(p => p.id === data.projectId ? { ...p, votes_count: data.newCount } : p)
      );
      setViewingStudentProject(prev =>
        prev?.id === data.projectId ? { ...prev, votes_count: data.newCount } : prev
      );
      showToast('Vote removed successfully', 'success');
      setVoteToDelete(null);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeletingVoteId('');
    }
  };

  const handleExportVotersCSV = () => {
    if (!projectVotersList.length) return;
    const header = ['#', 'Voter Name', 'Voter Email', 'IP Address', 'Date & Time Voted'];
    const rows = projectVotersList.map((v, i) => [
      i + 1,
      `"${v.voter_name || ''}"`,
      `"${v.voter_email || ''}"`,
      `"${v.ip_address || ''}"`,
      `"${new Date(v.created_at).toLocaleString('en-IN')}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [header.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${(viewingVotersProject?.title || 'project').replace(/[^a-z0-9]/gi, '_')}_voters.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveStudentProject = async event => {
    event.preventDefault();
    if (savingStudentProject) return;

    const formData = new FormData(event.currentTarget);
    const details = {};
    for (const field of studentRegistrationFields) {
      const value = formData.get(field.key).trim();
      const original = event.currentTarget.elements.namedItem(field.key).defaultValue;
      if (value !== original.trim()) details[field.key] = value;
    }
    if (!Object.keys(details).length) {
      setEditingStudentProject(null);
      return;
    }

    setSavingStudentProject(true);
    setStudentEditError('');
    try {
      const response = await fetch('/api/admin/student-projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editingStudentProject.id, details }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save registration.');
      setStudentRegistrations(previous =>
        previous.map(project => project.id === data.project.id ? data.project : project)
      );
      setViewingStudentProject(previous => previous?.id === data.project.id ? data.project : previous);
      setEditingStudentProject(null);
      showToast('Registration updated', 'success');
    } catch (error) {
      setStudentEditError(error.message);
    } finally {
      setSavingStudentProject(false);
    }
  };

  const handleUpdateStudentStatus = async (id, newStatus) => {
    setStudentActionLoading(id);
    try {
      const res = await fetch('/api/admin/student-projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update status');

      setStudentRegistrations(prev =>
        prev.map(p => (p.id === id ? { ...p, status: newStatus } : p))
      );
      if (viewingStudentProject?.id === id) {
        setViewingStudentProject(prev => ({ ...prev, status: newStatus }));
      }
      showToast(`Status updated to ${newStatus}`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setStudentActionLoading('');
    }
  };

  const handleResendStudentEmail = async (id, studentEmail, customEmail = null) => {
    if (!id) return;
    setResendingEmailId(id);
    try {
      const res = await fetch('/api/admin/student-projects/resend-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, customEmail }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to dispatch email');

      const updated = data.project;
      const finalSentEmail = updated?.email || customEmail || studentEmail;
      setStudentRegistrations(prev =>
        prev.map(p => (p.id === id ? { ...p, is_email_sent: true, email: finalSentEmail, email_sent_at: updated?.email_sent_at || new Date().toISOString(), security_pin: updated?.security_pin || p.security_pin } : p))
      );
      if (viewingStudentProject?.id === id) {
        setViewingStudentProject(prev => ({
          ...prev,
          email: finalSentEmail,
          is_email_sent: true,
          email_sent_at: updated?.email_sent_at || new Date().toISOString(),
          security_pin: updated?.security_pin || prev.security_pin,
        }));
      }
      showToast(`✉️ PIN email sent successfully to ${finalSentEmail}!`, 'success');
    } catch (err) {
      showToast(err.message || 'Failed to send email', 'error');
    } finally {
      setResendingEmailId('');
    }
  };

  const handleEditStudentEmail = async (proj) => {
    if (!proj) return;
    const current = proj.email || '';
    const newEmail = window.prompt(`Edit email address for ${proj.lead_student || 'Student'}:`, current);
    if (!newEmail || newEmail.trim() === current) return;
    const clean = newEmail.trim().toLowerCase();
    await handleResendStudentEmail(proj.id, proj.email, clean);
  };

  const handleToggleTop10 = (proj) => {
    setStudentProjectToTop10(proj);
  };

  const handleConfirmToggleTop10 = async () => {
    if (!studentProjectToTop10) return;
    const proj = studentProjectToTop10;
    const nextVal = !proj.is_top_10;
    setStudentActionLoading(proj.id);
    try {
      const res = await fetch('/api/admin/student-projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: proj.id, is_top_10: nextVal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update Top 10 status');

      setStudentRegistrations(prev =>
        prev.map(p => (p.id === proj.id ? { ...p, is_top_10: nextVal, status: nextVal ? 'APPROVED' : p.status } : p))
      );
      if (viewingStudentProject?.id === proj.id) {
        setViewingStudentProject(prev => ({ ...prev, is_top_10: nextVal, status: nextVal ? 'APPROVED' : prev.status }));
      }
      showToast(nextVal ? '⭐ Project featured in Top 10 Finalists!' : 'Project removed from Top 10', 'success');
      setStudentProjectToTop10(null);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setStudentActionLoading('');
    }
  };

  const handleDeleteStudentProject = async (id) => {
    setStudentActionLoading(id);
    try {
      const res = await fetch('/api/admin/student-projects', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete submission');

      setStudentRegistrations(prev => prev.filter(p => p.id !== id));
      if (viewingStudentProject?.id === id) {
        setViewingStudentProject(null);
      }
      setStudentProjectToDelete(null);
      showToast('Student submission deleted successfully', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setStudentActionLoading('');
    }
  };

  // Create/Edit event form
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventForm, setEventForm] = useState({ title: '', description: '', date: '', time: '', end_time: '', venue: '', registration_link: '', photos: '', speakers: [], week_number: '' });
  const [speakerInput, setSpeakerInput] = useState('');
  const [savingEvent, setSavingEvent] = useState(false);
  const [eventError, setEventError] = useState('');

  // Outcome form
  const [showOutcomeForm, setShowOutcomeForm] = useState(false);
  const [outcomeEvent, setOutcomeEvent] = useState(null);
  const [outcomeForm, setOutcomeForm] = useState({ outcome_title: '', outcome_summary: '', attendees_count: '', tags: '', photos: '' });
  const [savingOutcome, setSavingOutcome] = useState(false);
  const [viewingOutcome, setViewingOutcome] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [userToBan, setUserToBan] = useState(null);
  const [userToUnban, setUserToUnban] = useState(null);
  const [userPage, setUserPage] = useState(1);
  const [resourcePage, setResourcePage] = useState(1);
  const [pendingPage, setPendingPage] = useState(1);
  const [eventPage, setEventPage] = useState(1);
  const [contribResourcePage, setContribResourcePage] = useState(1);
  const [contribLeaderboardPage, setContribLeaderboardPage] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [eventToDelete, setEventToDelete] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  }, []);

  // GitHub Contributors
  const [ghData, setGhData] = useState(null);
  const [ghLoading, setGhLoading] = useState(false);
  const [ghError, setGhError] = useState('');

  const loadContributors = useCallback(async () => {
    setGhLoading(true); setGhError('');
    try {
      const res = await fetch('/api/github/contributors');
      const data = await res.json();
      if (data.error && !data.leaderboard?.length && !data.resources?.length) {
        setGhError(data.error);
      } else {
        setGhData(data);
      }
    } catch (e) {
      setGhError(e.message);
    }
    setGhLoading(false);
  }, []);

  // Settings
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwLoading, setPwLoading] = useState(false);
  const [pwMessage, setPwMessage] = useState({ type: '', text: '' });
  const [showOldPw, setShowOldPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [actionLoading, setActionLoading] = useState('');

  const loadData = useCallback(async () => {
    const res = await fetch('/api/admin/data');
    if (!res.ok) return;
    const data = await res.json();
    setStats(data.stats || {});
    setPending(data.pending || []);
    setAllResources(data.resources || []);
    setMeetings(data.meetings || []);
    setUsers(data.users || []);
    setRegistrations(data.registrations || []);
    setStudentRegistrations(data.studentRegistrations || []);
  }, []);

  useEffect(() => {
    async function init() {
      const res = await fetch('/api/admin/check');
      const data = await res.json();
      if (!data.isAdmin) { router.replace('/admin/login'); return; }
      setAdminUser({ email: data.email });
      await loadData();
      setLoading(false);
    }
    init();
  }, [router, loadData]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleResourceAction = async (resourceId, action) => {
    setActionLoading(resourceId + action);
    await fetch('/api/admin/resources', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resourceId, action }),
    });
    await loadData();
    setActionLoading('');
  };

  const handleUserAction = async (userId, action) => {
    setActionLoading(userId + action);
    try {
      const res = await fetch('/api/admin/users/action', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action }),
      });
      if (res.ok) {
        showToast(action === 'ban' ? 'User banned successfully! Contributions locked.' : 'User unbanned successfully! Access restored.');
      } else {
        const d = await res.json();
        showToast(d?.error || 'Action failed', 'error');
      }
      await loadData();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setActionLoading('');
    }
  };

  // ── Event Handlers ──────────────────────────────────────────────────────────
  const resetEventForm = () => {
    setEventForm({ title: '', description: '', date: '', time: '', end_time: '', venue: '', registration_link: '', cover_image: '', speakers: [], week_number: '' });
    setSpeakerInput('');
    setEditingEvent(null);
    setShowEventForm(false);
  };

  const handleEventImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    let uploadedUrls = [];
    for (const file of files) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', 'events');
      try {
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        const data = await res.json();
        if (data.success) {
          uploadedUrls.push(data.url);
        }
      } catch (err) {
        console.error(err);
      }
    }

    if (uploadedUrls.length > 0) {
      const existingPhotos = eventForm.cover_image ? eventForm.cover_image.split(',').map(p => p.trim()).filter(Boolean) : [];
      setEventForm({ ...eventForm, cover_image: [...existingPhotos, ...uploadedUrls].join(', ') });
    } else {
      alert('Upload failed for selected image(s)');
    }
  };

  const handleOutcomeImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    let uploadedUrls = [];
    for (const file of files) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', 'events');
      try {
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        const data = await res.json();
        if (data.success) {
          uploadedUrls.push(data.url);
        }
      } catch (err) {
        console.error(err);
      }
    }

    if (uploadedUrls.length > 0) {
      const existingPhotos = outcomeForm.photos ? outcomeForm.photos.split(',').map(p => p.trim()).filter(Boolean) : [];
      setOutcomeForm({ ...outcomeForm, photos: [...existingPhotos, ...uploadedUrls].join(', ') });
    } else {
      alert('Upload failed for selected image(s)');
    }
  };

  const openEditEvent = (meeting) => {
    const d = new Date(meeting.date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const mins = String(d.getMinutes()).padStart(2, '0');

    const parse12to24 = (t12) => {
      if (!t12) return '';
      const match = t12.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!match) return t12; // fallback if already 24h or unknown format
      let h = parseInt(match[1], 10);
      const m = match[2];
      const isPM = match[3].toUpperCase() === 'PM';
      if (isPM && h < 12) h += 12;
      if (!isPM && h === 12) h = 0;
      return `${String(h).padStart(2, '0')}:${m}`;
    };

    setEventForm({
      title: meeting.title,
      description: meeting.description || '',
      date: `${year}-${month}-${day}`,
      time: meeting.start_time ? parse12to24(meeting.start_time) : `${hours}:${mins}`,
      end_time: meeting.end_time ? parse12to24(meeting.end_time) : '',
      venue: meeting.venue,
      registration_link: meeting.registration_link,
      cover_image: meeting.cover_image || '',
      speakers: meeting.speakers || [],
      week_number: meeting.week_number || ''
    });
    setEditingEvent(meeting);
    setShowEventForm(true);
    setShowOutcomeForm(false);
    setActiveTab('events');
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    setSavingEvent(true);
    setEventError('');
    const dateTime = new Date(`${eventForm.date}T${eventForm.time || '10:00'}`).toISOString();

    const url = editingEvent ? `/api/admin/meetings/${editingEvent.id}` : '/api/admin/meetings';
    const method = editingEvent ? 'PUT' : 'POST';
    try {
      const format12 = (t24) => {
        if (!t24) return '';
        // If it already has AM/PM, it's already formatted
        if (t24.toLowerCase().includes('am') || t24.toLowerCase().includes('pm')) return t24;
        const [h, m] = t24.split(':');
        let hours = parseInt(h, 10);
        if (isNaN(hours)) return t24;
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `${String(hours).padStart(2, '0')}:${m} ${ampm}`;
      };

      const payload = {
        ...eventForm,
        date: dateTime,
        start_time: eventForm.time ? format12(eventForm.time) : null,
        end_time: eventForm.end_time ? format12(eventForm.end_time) : null,
        week_number: eventForm.week_number ? parseInt(eventForm.week_number, 10) : null
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      let data;
      try {
        data = await res.json();
      } catch (err) {
        setEventError(`Server returned an invalid response (${res.status}). Ensure the database is synced.`);
        setSavingEvent(false);
        return;
      }

      if (!res.ok) {
        setEventError(data?.error || `Request failed (${res.status})`);
        setSavingEvent(false);
        return;
      }
      const isEditing = !!editingEvent;
      await loadData();
      resetEventForm();
      showToast(isEditing ? 'Event successfully updated!' : 'Event successfully created!');
    } catch (err) {
      setEventError(err.message || 'Network error');
    }
    setSavingEvent(false);
  };

  const handleDeleteEvent = (id) => {
    setEventToDelete(id);
  };

  const confirmDeleteEvent = async () => {
    if (!eventToDelete) return;
    await fetch(`/api/admin/meetings/${eventToDelete}`, { method: 'DELETE' });
    await loadData();
    setEventToDelete(null);
    showToast('Event successfully deleted!');
  };

  const openOutcomeForm = (meeting) => {
    setOutcomeEvent(meeting);
    setOutcomeForm({
      outcome_title: meeting.outcome_title || '',
      outcome_summary: meeting.outcome_summary || '',
      attendees_count: meeting.attendees_count?.toString() || '',
      tags: (meeting.tags || []).join(', '),
      photos: (meeting.photos || []).join(', '),
    });
    setShowOutcomeForm(true);
    setShowEventForm(false);
    setActiveTab('events');
  };

  const handleSaveOutcome = async (e) => {
    e.preventDefault();
    if (!outcomeEvent?.id) return;
    setSavingOutcome(true);
    const tagsArr = outcomeForm.tags.split(',').map(t => t.trim()).filter(Boolean);
    const photosArr = outcomeForm.photos.split(',').map(t => t.trim()).filter(Boolean);
    const res = await fetch(`/api/admin/meetings/${outcomeEvent.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        outcome_title: outcomeForm.outcome_title,
        outcome_summary: outcomeForm.outcome_summary,
        attendees_count: outcomeForm.attendees_count,
        tags: tagsArr,
        photos: photosArr,
        status: 'COMPLETED',
      }),
    });

    if (!res.ok) {
      alert(`Request failed (${res.status})`);
    } else {
      showToast('Outcome successfully saved!');
    }
    await loadData();
    setShowOutcomeForm(false);
    setOutcomeEvent(null);
    setSavingOutcome(false);
  };

  if (loading) return (
    <div className="light-theme" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8FAFC' }}>
      <span style={{ color: 'var(--text-muted)' }}>Loading admin panel...</span>
    </div>
  );

  const now = currentTime;

  const filteredMeetings = meetings.filter(m => {
    if (!eventSearch) return true;
    const q = eventSearch.toLowerCase();
    return m.title.toLowerCase().includes(q) || (m.description && m.description.toLowerCase().includes(q));
  });

  const upcoming = filteredMeetings.filter(m => new Date(m.date) >= now);
  const pastEvents = filteredMeetings.filter(m => new Date(m.date) < now);
  const outcomesList = pastEvents.filter(m => m.status === 'COMPLETED');

  const navItems = [
    { id: 'overview', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>, label: 'Overview' },
    { id: 'resources', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>, label: 'Resources', count: pending.length },
    { id: 'events', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>, label: 'Events', count: meetings.length },
    { id: 'users', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4-4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>, label: 'Users', count: users.length },
    { id: 'contributors', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>, label: 'Contributors', count: ghData?.summary?.contributors || 0 },
    { id: 'registrations', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>, label: 'Registrations', count: registrations.length },
    { id: 'student_registrations', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>, label: 'Student Register', count: studentRegistrations.length },
    { id: 'settings', icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>, label: 'Settings' },
  ];

  return (
    <>
      <div className="light-theme admin-layout">

        {/* ── DESKTOP SIDEBAR (hidden on mobile) ───────────────────────────────── */}
        <aside className="admin-sidebar">
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.2, marginBottom: '4px' }}>
              Open Intelligence
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              PiBi Foundation
            </div>
          </div>

          <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navItems.map(tab => (
              <button
                key={tab.id}
                className={`sidebar-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'resources') setResourceTab('all');
                  if (tab.id === 'contributors' && !ghData && !ghLoading) loadContributors();
                }}
                style={{ color: activeTab === tab.id ? '#ffffff' : 'var(--text-secondary)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.1rem', width: '20px', textAlign: 'center' }}>{tab.icon}</span>
                  <span style={{ fontWeight: activeTab === tab.id ? 700 : 500, fontSize: '0.85rem' }}>{tab.label}</span>
                </div>
                {tab.count > 0 && (
                  <span className="sidebar-badge" style={{
                    background: activeTab === tab.id ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.05)',
                    color: activeTab === tab.id ? '#ffffff' : 'var(--text-muted)',
                    padding: '2px 8px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 600, transition: 'all 0.2s'
                  }}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
              <div style={{
                width: 36, height: 36,
                background: 'rgba(0,0,0,0.05)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)',
              }}>
                {adminUser?.email?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  {adminUser?.email}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#34d399', fontWeight: 600 }}>
                  Admin
                </div>
              </div>
            </div>
            <button
              onClick={async () => { await fetch('/api/admin/logout', { method: 'POST' }); router.push('/admin/login'); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: 'transparent', border: 'none', color: 'var(--text-muted)',
                cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, padding: 0,
                transition: 'color 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              <span style={{ fontSize: '1.1rem' }}>↪</span> Logout
            </button>
          </div>
        </aside>

        {/* ── MOBILE TOPBAR (hidden on desktop): logo left, hamburger right ──────── */}
        <header className="mobile-topbar">
          <div style={{ fontWeight: 800, fontSize: '1rem', background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Open Intelligence
          </div>
          <button className="mobile-nav-toggle" onClick={() => setMobileMenuOpen(o => !o)}>
            {mobileMenuOpen ? (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </header>

        {/* Mobile dropdown backdrop */}
        <div className={`mobile-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>

        {/* Mobile dropdown menu (nav + user), opens below the topbar */}
        <div className={`mobile-dropdown ${mobileMenuOpen ? 'open' : ''}`}>
          {navItems.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                if (tab.id === 'resources') setResourceTab('all');
                setMobileMenuOpen(false);
                if (tab.id === 'contributors' && !ghData && !ghLoading) loadContributors();
              }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: activeTab === tab.id ? 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' : 'transparent',
                border: 'none',
                color: activeTab === tab.id ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: activeTab === tab.id ? '0 4px 10px rgba(31, 111, 178, 0.2)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.1rem', width: '20px', textAlign: 'center' }}>{tab.icon}</span>
                <span style={{ fontWeight: activeTab === tab.id ? 700 : 500, fontSize: '0.85rem' }}>{tab.label}</span>
              </div>
              {tab.count > 0 && (
                <span style={{
                  background: activeTab === tab.id ? 'rgba(255,255,255,0.2)' : (tab.id === 'pending' ? 'rgba(245,158,11,0.1)' : 'rgba(0,0,0,0.05)'),
                  color: activeTab === tab.id ? '#ffffff' : (tab.id === 'pending' ? '#fbbf24' : 'var(--text-muted)'),
                  padding: '2px 8px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 600
                }}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
          <div style={{ borderTop: '1px solid var(--border)', marginTop: 'auto', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
              <div style={{
                width: 36, height: 36,
                background: 'rgba(99,102,241,0.1)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', fontWeight: 700, color: '#6366f1',
                flexShrink: 0
              }}>
                {adminUser?.email?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-all', lineHeight: 1.2 }}>
                  {adminUser?.email}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#34d399', fontWeight: 600, marginTop: '2px' }}>
                  Admin
                </div>
              </div>
            </div>
            <button
              onClick={async () => { await fetch('/api/admin/logout', { method: 'POST' }); router.push('/admin/login'); }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#f87171',
                cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600,
                padding: '0.6rem',
                borderRadius: '8px',
                width: '100%',
                transition: 'background 0.2s'
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>↪</span> Logout
            </button>
          </div>
        </div>

        {/* ── MAIN CONTENT ───────────────────────────────────────────────────── */}
        <main className="admin-main">

          {/* Header Section */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800, margin: 0, background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textTransform: 'capitalize' }}>
                {activeTab === 'pending' ? 'Pending Review' : activeTab === 'student_registrations' ? 'Student Register' : activeTab}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '4px 0 0' }}>
                Open Intelligence Hub · Madurai AI Community
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {activeTab === 'pending' && pending.length > 0 && (
                <button
                  onClick={() => setActiveTab('pending')}
                  style={{ padding: '0.4rem 1rem', background: 'rgba(245,158,11,0.1)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  <span>{pending.length} pending</span>
                </button>
              )}
            </div>
          </div>

          {/* ── OVERVIEW ─────────────────────────────────────────────────────── */}
          {activeTab === 'overview' && (
            <div>
              <form method="post" action="/api/admin/backup" style={{ marginBottom: '1.25rem' }}>
                <Btn type="submit">Download backup ZIP</Btn>
                <small style={{ display: 'block', marginTop: 6 }}>Includes student registrations, event records and uploaded files. Keep this private archive somewhere secure.</small>
              </form>
              <div className="overview-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { label: 'Total Resources', value: stats.total || 0, color: '#6366f1', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg> },
                  { label: 'Pending Review', value: stats.pending || 0, color: '#f59e0b', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> },
                  { label: 'Approved', value: stats.approved || 0, color: '#10b981', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> },
                  { label: 'Featured', value: stats.featured || 0, color: '#06b6d4', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> },
                  { label: 'Contributors', value: stats.contributors || 0, color: '#8b5cf6', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> },
                  { label: 'Upcoming Events', value: upcoming.length, color: '#ec4899', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> },
                  { label: 'Past Sessions', value: pastEvents.length, color: '#64748b', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg> },
                  { label: 'Student Register', value: studentRegistrations.length, color: '#0ea5e9', icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg> },
                ].map(({ label, value, color, icon }) => (
                  <div key={label} style={{ background: '#ffffff', border: '1px solid var(--border)', padding: '1.25rem', borderRadius: '14px', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.2s' }}>
                    <div style={{ fontSize: '1.1rem', opacity: 0.9, color }}>{icon}</div>
                    <div>
                      <div style={{ fontSize: '1.75rem', fontWeight: 700, color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{value}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem', fontWeight: 500 }}>{label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button onClick={() => { setActiveTab('resources'); setResourceTab('pending'); }} style={{ padding: '0.6rem 1.25rem', background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'opacity 0.2s', boxShadow: '0 4px 10px rgba(31, 111, 178, 0.2)' }} onMouseEnter={e => e.currentTarget.style.opacity = '0.85'} onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                  Review Pending ({pending.length}) <span>→</span>
                </button>
                <button onClick={() => { setActiveTab('events'); resetEventForm(); setShowEventForm(true); }} style={{ padding: '0.6rem 1.25rem', background: '#005b9f', color: '#ffffff', border: 'none', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'opacity 0.2s', boxShadow: '0 4px 10px rgba(0, 91, 159, 0.2)' }} onMouseEnter={e => e.currentTarget.style.opacity = '0.85'} onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                  <span>+</span> Add Event
                </button>
              </div>
            </div>
          )}

          {/* ── RESOURCES (includes Pending) ─────────────────────────────────── */}
          {activeTab === 'resources' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

              <div className="outcome-filter-desktop" style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--border)', marginBottom: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                {['pending', 'approved', 'featured', 'rejected', 'all'].map(tab => {
                  const count = tab === 'all' ? allResources.length :
                    tab === 'pending' ? pending.length :
                      allResources.filter(r => r.status === tab.toUpperCase()).length;
                  return (
                    <button
                      key={tab}
                      onClick={() => { setResourceTab(tab); setResourcePage(1); }}
                      style={{
                        background: 'none', border: 'none', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer',
                        padding: '0.5rem 0',
                        borderBottom: resourceTab === tab ? '2px solid #2ec4b6' : '2px solid transparent',
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap',
                        ...(resourceTab === tab ? { background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : { color: 'var(--text-muted)' })
                      }}
                      onMouseEnter={(e) => {
                        if (resourceTab !== tab) {
                          e.target.style.background = 'linear-gradient(135deg, #1f6fb2, #2ec4b6)';
                          e.target.style.WebkitBackgroundClip = 'text';
                          e.target.style.WebkitTextFillColor = 'transparent';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (resourceTab !== tab) {
                          e.target.style.background = 'none';
                          e.target.style.WebkitBackgroundClip = 'initial';
                          e.target.style.WebkitTextFillColor = 'initial';
                          e.target.style.color = 'var(--text-muted)';
                        }
                      }}
                    >
                      {tab === 'all' ? `All (${count})` :
                        tab === 'pending' ? `Pending Review (${count})` :
                          `${tab.charAt(0).toUpperCase() + tab.slice(1)} (${count})`}
                    </button>
                  );
                })}
              </div>
              <div className="outcome-filter-mobile">
                <ResourceMobileDropdown value={resourceTab} onChange={v => { setResourceTab(v); setResourcePage(1); }} allResources={allResources} pending={pending} />
              </div>

              {(() => {
                const resPerPage = 5;
                const filteredRes = resourceTab === 'all' ? allResources
                  : resourceTab === 'pending' ? pending
                    : allResources.filter(r => r.status === resourceTab.toUpperCase());

                const totalResPages = Math.ceil(filteredRes.length / resPerPage);
                const currentRes = filteredRes.slice((resourcePage - 1) * resPerPage, resourcePage * resPerPage);

                if (filteredRes.length === 0) {
                  return (
                    <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', borderRadius: '16px' }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>No {resourceTab !== 'all' ? resourceTab : ''} resources found.</p>
                    </div>
                  );
                }

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {currentRes.map((r) => (
                      <div key={r.id} className="glass-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap', borderRadius: '12px', background: '#ffffff', border: '1px solid var(--border)' }}>
                        <div style={{ flex: 1, minWidth: '220px' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                            <Link href={`/contribute/${r.slug}`} target="_blank" style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#1f6fb2' }}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                              {r.title} ↗
                            </Link>
                            <StatusBadge status={r.status} />
                          </div>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0 0 0.5rem', lineHeight: 1.4 }}>{r.description}</p>
                          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)', flexWrap: 'wrap', alignItems: 'center' }}>
                            {r.category && (
                              <span style={{ padding: '0.1rem 0.4rem', background: 'rgba(99,102,241,0.05)', color: '#6366f1', borderRadius: '4px', border: '1px solid rgba(99,102,241,0.1)' }}>
                                {r.category.icon} {r.category.name}
                              </span>
                            )}
                            <span>by @{r.contributor?.username}</span>
                            {r.github_stars > 0 && <span>⭐ {r.github_stars}</span>}
                            {r.github_language && <span>💻 {r.github_language}</span>}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignSelf: 'center' }}>
                          {r.status !== 'FEATURED' && <Btn variant="primary" onClick={() => handleResourceAction(r.id, 'feature')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', minWidth: '90px' }} disabled={!!actionLoading}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> Feature</Btn>}
                          {r.status !== 'APPROVED' && r.status !== 'FEATURED' && <Btn variant="success" onClick={() => handleResourceAction(r.id, 'approve')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', minWidth: '90px' }} disabled={!!actionLoading}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Approve</Btn>}
                          {r.status !== 'REJECTED' && <Btn variant="danger" onClick={() => handleResourceAction(r.id, 'reject')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', minWidth: '90px' }} disabled={!!actionLoading}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Reject</Btn>}
                        </div>
                      </div>
                    ))}
                    {totalResPages > 1 && (
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', padding: '1rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)', marginTop: '1rem' }}>
                        <Btn variant="previous" onClick={() => setResourcePage(p => Math.max(1, p - 1))} disabled={resourcePage === 1} style={{ padding: '0.4rem 1rem' }}>Previous</Btn>
                        <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Page {resourcePage} of {totalResPages}</span>
                        <Btn variant="next" onClick={() => setResourcePage(p => Math.min(totalResPages, p + 1))} disabled={resourcePage === totalResPages} style={{ padding: '0.4rem 1rem' }}>Next</Btn>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* ── EVENTS TAB ───────────────────────────────────────────────────── */}
          {activeTab === 'events' && (
            <div>
              {/* Action bar */}
              {!showEventForm && !showOutcomeForm && (
                <Btn onClick={() => { resetEventForm(); setShowEventForm(true); }} style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', color: 'white', border: 'none', boxShadow: '0 4px 10px rgba(31, 111, 178, 0.2)' }}>
                  + Create New Event
                </Btn>
              )}

              {/* CREATE / EDIT Event Form */}
              {showEventForm && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5,8,16,0.8)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
                  <div className="glass-card" style={{ padding: '1.5rem 2rem', borderRadius: '16px', border: '1px solid rgba(99,102,241,0.4)', width: '100%', maxWidth: '550px', background: 'var(--bg-primary)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: 0 }}>
                        {editingEvent ? 'Edit Event' : 'Create New Event'}
                      </h3>
                      <button onClick={resetEventForm} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '1.25rem', cursor: 'pointer' }}>✖</button>
                    </div>
                    <div className="custom-scrollbar" style={{ maxHeight: 'calc(85vh - 6rem)', overflowY: 'auto', paddingRight: '0.5rem', marginRight: '-0.5rem' }}>
                      <form onSubmit={handleSaveEvent} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {eventError && (
                          <div style={{ padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', color: '#f87171', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                            {eventError}
                          </div>
                        )}
                        <Field label="Event Title">
                          <input required placeholder="e.g. Build a RAG Pipeline with LangChain" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} className="input-field" />
                        </Field>
                        <Field label="Description / Agenda">
                          <textarea required placeholder="What will be covered, who should attend..." value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} className="input-field" style={{ minHeight: '100px' }} />
                        </Field>
                        <div className="form-grid">
                          <Field label="Date"><input required type="date" value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} className="input-field" style={{ color: eventForm.date ? 'var(--text-primary)' : 'var(--text-muted, #94a3b8)', textTransform: 'uppercase' }} /></Field>
                          <Field label="Timing">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <input type="time" value={eventForm.time} onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })} className="input-field" style={{ padding: '0.4rem', fontSize: '0.8rem', color: eventForm.time ? 'var(--text-primary)' : 'var(--text-muted, #94a3b8)' }} />
                              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>to</span>
                              <input type="time" value={eventForm.end_time} onChange={(e) => setEventForm({ ...eventForm, end_time: e.target.value })} className="input-field" style={{ padding: '0.4rem', fontSize: '0.8rem', color: eventForm.end_time ? 'var(--text-primary)' : 'var(--text-muted, #94a3b8)' }} />
                            </div>
                          </Field>
                        </div>
                        <div className="form-grid">
                          <Field label="Venue">
                            <input required placeholder="e.g. PiBi Office, Madurai / Online – Google Meet" value={eventForm.venue} onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })} className="input-field" />
                          </Field>
                          <Field label="Map Link">
                            <input type="url" value="https://maps.app.goo.gl/Hvao81P2PoEwxEja8" readOnly className="input-field" style={{ backgroundColor: '#f8fafc', color: '#64748b' }} />
                          </Field>
                        </div>
                        <div className="form-grid">
                          <Field label="Week Number">
                            <input type="number" placeholder="e.g. 58" value={eventForm.week_number} onChange={(e) => setEventForm({ ...eventForm, week_number: e.target.value })} className="input-field" />
                          </Field>
                          <Field label="Registration / Join Link (optional)">
                            <input type="url" placeholder="https://..." value={eventForm.registration_link} onChange={(e) => setEventForm({ ...eventForm, registration_link: e.target.value })} className="input-field" />
                          </Field>
                        </div>
                        <Field label="Speakers (Optional)">
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input type="text" placeholder="e.g. Speaker Name" value={speakerInput} onChange={(e) => setSpeakerInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (speakerInput.trim()) { setEventForm({ ...eventForm, speakers: [...(eventForm.speakers || []), speakerInput.trim()] }); setSpeakerInput(''); } } }} className="input-field" style={{ width: '100%', maxWidth: '350px', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }} />
                            <button type="button" onClick={() => { if (speakerInput.trim()) { setEventForm({ ...eventForm, speakers: [...(eventForm.speakers || []), speakerInput.trim()] }); setSpeakerInput(''); } }} style={{ padding: '0 2rem', minWidth: '115px', background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', boxShadow: '0 2px 4px rgba(31, 111, 178, 0.2)' }}>Add</button>
                          </div>
                          {eventForm.speakers && eventForm.speakers.length > 0 && (
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                              {eventForm.speakers.map((s, idx) => (
                                <span key={idx} style={{ padding: '4px 10px', background: 'rgba(31, 111, 178, 0.1)', color: '#1f6fb2', borderRadius: '16px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(31, 111, 178, 0.2)' }}>
                                  {s}
                                  <button type="button" onClick={() => setEventForm({ ...eventForm, speakers: eventForm.speakers.filter((_, i) => i !== idx) })} style={{ background: 'transparent', border: 'none', color: '#1f6fb2', cursor: 'pointer', padding: 0, fontSize: '1rem', lineHeight: 1 }}>&times;</button>
                                </span>
                              ))}
                            </div>
                          )}
                        </Field>
                        <Field label="Event Banners / Photos">
                          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 1rem', border: '1px solid rgba(31, 111, 178, 0.3)', borderRadius: '8px', background: 'rgba(31, 111, 178, 0.05)', cursor: 'pointer', transition: 'all 0.2s', width: 'fit-content' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(31, 111, 178, 0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(31, 111, 178, 0.05)'}>
                            <input type="file" multiple accept="image/*" onChange={handleEventImageUpload} style={{ display: 'none' }} />
                            <div style={{ width: '32px', height: '32px', background: 'rgba(31, 111, 178, 0.15)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1f6fb2' }}>
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span style={{ color: '#1f6fb2', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.2 }}>Upload Images</span>
                              <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Select multiple</span>
                            </div>
                          </label>

                          {eventForm.cover_image && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '1.5rem' }}>
                              {eventForm.cover_image.split(',').map(p => p.trim()).filter(Boolean).map((photoUrl, idx) => (
                                <div key={idx} style={{ position: 'relative', height: '100px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(99,102,241,0.2)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', background: 'transparent' }}>
                                  <img src={photoUrl} alt={`Event ${idx}`} style={{ height: '100%', width: 'auto', objectFit: 'contain', display: 'block' }} />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newPhotos = eventForm.cover_image.split(',').map(p => p.trim()).filter(Boolean).filter((_, i) => i !== idx);
                                      setEventForm({ ...eventForm, cover_image: newPhotos.join(', ') });
                                    }}
                                    style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(239,68,68,0.9)', border: 'none', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.85rem', zIndex: 5, backdropFilter: 'blur(4px)', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                                  >
                                    &times;
                                  </button>
                                  {idx === 0 && (
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(99,102,241,0.9)', color: 'white', fontSize: '0.65rem', textAlign: 'center', padding: '2px 0', fontWeight: 700, letterSpacing: '0.5px' }}>MAIN</div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </Field>
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                          <Btn variant="outline" onClick={resetEventForm}>Cancel</Btn>
                          <Btn type="submit" disabled={savingEvent}>{savingEvent ? 'Saving...' : editingEvent ? 'Update Event' : 'Create Event'}</Btn>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              )}

              {/* ADD OUTCOME Form */}
              {showOutcomeForm && outcomeEvent && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5,8,16,0.8)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
                  <div className="glass-card" style={{ padding: '1.5rem 2rem', borderRadius: '16px', border: '1px solid rgba(52,211,153,0.4)', width: '100%', maxWidth: '550px', background: 'var(--bg-primary)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div>
                        <h3 style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: 0, display: 'inline-block' }}>Add Session Outcome</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>For: <strong style={{ color: 'var(--text-secondary)' }}>{outcomeEvent.title}</strong></p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(52,211,153,0.1)', color: '#34d399', border: '1px solid rgba(52,211,153,0.3)', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>→ COMPLETED</span>
                        <button onClick={() => { setShowOutcomeForm(false); setOutcomeEvent(null); }} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '1.25rem', cursor: 'pointer' }}>✖</button>
                      </div>
                    </div>
                    <div className="custom-scrollbar" style={{ maxHeight: 'calc(85vh - 6rem)', overflowY: 'auto', paddingRight: '0.5rem', marginRight: '-0.5rem' }}>
                      <form onSubmit={handleSaveOutcome} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Field label="Session Outcome Title">
                          <input required placeholder="e.g. Built a RAG Pipeline with 28 Attendees!" value={outcomeForm.outcome_title} onChange={(e) => setOutcomeForm({ ...outcomeForm, outcome_title: e.target.value })} className="input-field" />
                        </Field>
                        <Field label="What happened? What was built / discussed?">
                          <textarea required placeholder="Describe what was covered, demos built, key learnings, feedback from attendees..." value={outcomeForm.outcome_summary} onChange={(e) => setOutcomeForm({ ...outcomeForm, outcome_summary: e.target.value })} className="input-field" style={{ minHeight: '120px' }} />
                        </Field>
                        <div className="form-grid">
                          <Field label="Attendees Count"><input type="number" min="0" placeholder="e.g. 28" value={outcomeForm.attendees_count} onChange={(e) => setOutcomeForm({ ...outcomeForm, attendees_count: e.target.value })} className="input-field" /></Field>
                          <Field label="Topics Covered (comma-separated)"><input placeholder="e.g. RAG, LangChain, Agents, MCP" value={outcomeForm.tags} onChange={(e) => setOutcomeForm({ ...outcomeForm, tags: e.target.value })} className="input-field" /></Field>
                        </div>
                        <Field label="Upload Outcome Photos">
                          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 1rem', border: '1px solid rgba(52,211,153,0.4)', borderRadius: '8px', background: 'rgba(52,211,153,0.05)', cursor: 'pointer', transition: 'all 0.2s', width: 'fit-content' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(52,211,153,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(52,211,153,0.05)'}>
                            <input type="file" multiple accept="image/*" onChange={handleOutcomeImageUpload} style={{ display: 'none' }} />
                            <div style={{ width: '32px', height: '32px', background: 'rgba(52,211,153,0.15)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span style={{ color: '#10b981', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.2 }}>Upload Photos</span>
                              <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Select multiple</span>
                            </div>
                          </label>

                          {outcomeForm.photos && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '1.5rem' }}>
                              {outcomeForm.photos.split(',').map(p => p.trim()).filter(Boolean).map((photoUrl, idx) => (
                                <div key={idx} style={{ position: 'relative', height: '100px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(52,211,153,0.3)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', background: 'transparent' }}>
                                  <img src={photoUrl} alt={`Outcome ${idx}`} style={{ height: '100%', width: 'auto', objectFit: 'contain', display: 'block', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newPhotos = outcomeForm.photos.split(',').map(p => p.trim()).filter(Boolean).filter((_, i) => i !== idx);
                                      setOutcomeForm({ ...outcomeForm, photos: newPhotos.join(', ') });
                                    }}
                                    style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(239,68,68,0.9)', border: 'none', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.85rem', zIndex: 5, backdropFilter: 'blur(4px)', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                                  >
                                    &times;
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </Field>
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                          <Btn variant="outline" onClick={() => { setShowOutcomeForm(false); setOutcomeEvent(null); }}>Cancel</Btn>
                          <Btn variant="success" type="submit" disabled={savingOutcome}>{savingOutcome ? 'Saving...' : '✅ Mark as Completed'}</Btn>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              )}

              {/* Events list */}
              {!showEventForm && !showOutcomeForm && (
                <div className="event-tabs">
                  <button
                    onClick={() => { setEventTab('upcoming'); setEventPage(1); }}
                    style={{ background: 'none', border: 'none', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', padding: '0.5rem 0', borderBottom: eventTab === 'upcoming' ? '2px solid #2ec4b6' : '2px solid transparent', transition: 'all 0.2s', ...(eventTab === 'upcoming' ? { background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : { color: 'var(--text-muted)' }) }}>
                    Upcoming Events ({upcoming.length})
                  </button>
                  <button
                    onClick={() => { setEventTab('past'); setEventPage(1); }}
                    style={{ background: 'none', border: 'none', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', padding: '0.5rem 0', borderBottom: eventTab === 'past' ? '2px solid #2ec4b6' : '2px solid transparent', transition: 'all 0.2s', ...(eventTab === 'past' ? { background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : { color: 'var(--text-muted)' }) }}>
                    Past Sessions ({pastEvents.length})
                  </button>

                  <div style={{ flex: 1 }}></div>
                  <div style={{ position: 'relative', flex: '1 1 200px' }}>
                    <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </span>
                    <input
                      type="text"
                      placeholder="Search events..."
                      value={eventSearch}
                      onChange={(e) => setEventSearch(e.target.value)}
                      className="input-field"
                      style={{ paddingLeft: '32px', paddingRight: '12px', paddingTop: '6px', paddingBottom: '6px', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>
              )}

              {meetings.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', borderRadius: '16px' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📅</div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No events yet. Create your first event!</p>
                </div>
              ) : (
                <>
                  {eventTab === 'upcoming' && (
                    upcoming.length > 0 ? (() => {
                      const evtPerPage = 5;
                      const totalEvtPages = Math.ceil(upcoming.length / evtPerPage);
                      const currentEvt = upcoming.slice((eventPage - 1) * evtPerPage, eventPage * evtPerPage);
                      return (
                        <>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {currentEvt.map((m) => <EventRow key={m.id} m={m} onEdit={openEditEvent} onDelete={handleDeleteEvent} onOutcome={openOutcomeForm} onRefresh={loadData} isPast={false} onViewOutcome={setViewingOutcome} />)}
                          </div>
                          {totalEvtPages > 1 && (
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', padding: '1rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)', marginTop: '1rem' }}>
                              <Btn variant="previous" onClick={() => setEventPage(p => Math.max(1, p - 1))} disabled={eventPage === 1} style={{ padding: '0.4rem 1rem' }}>Previous</Btn>
                              <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Page {eventPage} of {totalEvtPages}</span>
                              <Btn variant="next" onClick={() => setEventPage(p => Math.min(totalEvtPages, p + 1))} disabled={eventPage === totalEvtPages} style={{ padding: '0.4rem 1rem' }}>Next</Btn>
                            </div>
                          )}
                        </>
                      );
                    })() : (
                      <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No upcoming events currently scheduled.</p>
                    )
                  )}

                  {eventTab === 'past' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '1.5rem', width: '100%' }}>
                        <div className="outcome-filter-desktop" style={{ display: 'flex', gap: '0.25rem', background: 'var(--bg-secondary, #f8fafc)', padding: '0.35rem', borderRadius: '12px', border: '1px solid var(--border)', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)', flexWrap: 'wrap' }}>
                          {[
                            { value: 'select', label: 'All Outcomes' },
                            { value: 'pending', label: <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><circle cx="10" cy="16" r="5" strokeWidth="2" fill="var(--bg-secondary)"></circle><polyline points="10 14 10 16 11.5 17.5"></polyline></svg>Pending</> },
                            { value: 'complete', label: <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>Completed</> }
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => setOutcomeFilter(opt.value)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                whiteSpace: 'nowrap',
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                border: 'none',
                                fontSize: '0.85rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                background: outcomeFilter === opt.value ? 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' : 'transparent',
                                color: outcomeFilter === opt.value ? '#ffffff' : '#64748b',
                                boxShadow: outcomeFilter === opt.value ? '0 4px 10px rgba(31, 111, 178, 0.2)' : 'none'
                              }}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                        <div className="outcome-filter-mobile">
                          <CustomMobileDropdown
                            value={outcomeFilter}
                            onChange={(val) => setOutcomeFilter(val)}
                          />
                        </div>
                      </div>

                      {(() => {
                        let filteredOutcomes = pastEvents;
                        if (outcomeFilter === 'pending') {
                          filteredOutcomes = pastEvents.filter(m => m.status !== 'COMPLETED' || !m.outcome_title);
                        } else if (outcomeFilter === 'complete') {
                          filteredOutcomes = pastEvents.filter(m => m.status === 'COMPLETED' && m.outcome_title);
                        }

                        if (filteredOutcomes.length === 0) {
                          return <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No past sessions found for this filter.</p>;
                        }

                        const evtPerPage = 5;
                        const totalEvtPages = Math.ceil(filteredOutcomes.length / evtPerPage);
                        const currentEvt = filteredOutcomes.slice((eventPage - 1) * evtPerPage, eventPage * evtPerPage);

                        return (
                          <>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              {currentEvt.map(m => <EventRow key={m.id} m={m} onEdit={openEditEvent} onDelete={handleDeleteEvent} onOutcome={openOutcomeForm} onRefresh={loadData} isPast={true} onViewOutcome={setViewingOutcome} />)}
                            </div>
                            {totalEvtPages > 1 && (
                              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', padding: '1rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)', marginTop: '1rem' }}>
                                <Btn variant="previous" onClick={() => setEventPage(p => Math.max(1, p - 1))} disabled={eventPage === 1} style={{ padding: '0.4rem 1rem' }}>Previous</Btn>
                                <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Page {eventPage} of {totalEvtPages}</span>
                                <Btn variant="next" onClick={() => setEventPage(p => Math.min(totalEvtPages, p + 1))} disabled={eventPage === totalEvtPages} style={{ padding: '0.4rem 1rem' }}>Next</Btn>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  )}
                </>
              )}

              {/* VIEW OUTCOME MODAL */}
              {viewingOutcome && (() => {
                const modalBgImage = viewingOutcome.photos && viewingOutcome.photos.length > 0 ? viewingOutcome.photos[0] : null;

                return (
                  <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5,8,16,0.85)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }} onClick={() => setViewingOutcome(null)}>
                    <div
                      className="glass-card"
                      style={{
                        padding: '2rem',
                        borderRadius: '24px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        width: '100%',
                        maxWidth: '650px',
                        background: 'var(--bg-primary)',
                        boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.7)'
                      }}
                      onClick={e => e.stopPropagation()}
                    >
                      <div className="custom-scrollbar" style={{ maxHeight: 'calc(80vh - 4rem)', overflowY: 'auto' }}>

                        {/* First Card - Image Banner */}
                        <div style={{
                          position: 'relative',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          marginBottom: '1rem',
                          background: modalBgImage
                            ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${modalBgImage})`
                            : '#0f172a',
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          minHeight: '200px',
                          border: '1px solid rgba(255,255,255,0.15)'
                        }}>
                          <h3 style={{
                            color: '#ffffff',
                            fontWeight: 300,
                            fontSize: '1rem',
                            margin: 0,
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            position: 'absolute',
                            top: '16px',
                            left: '16px'
                          }}>Outcome Details</h3>
                        </div>

                        {/* Second Card - Content */}
                        <div style={{
                          background: 'rgba(255, 255, 255, 0.03)',
                          padding: '1.5rem',
                          borderRadius: '16px',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                          <h4 style={{ color: '#34d399', fontWeight: 600, fontSize: '1.1rem', margin: '0 0 12px 0', textTransform: 'uppercase' }}>{viewingOutcome.outcome_title}</h4>
                          <div style={{
                            color: '#ffffff',
                            fontSize: '0.95rem',
                            lineHeight: '1.8',
                            whiteSpace: 'pre-wrap',
                            background: 'rgba(15, 23, 42, 0.5)',
                            padding: '1.25rem',
                            borderRadius: '12px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)'
                          }}>
                            {viewingOutcome.outcome_summary}
                          </div>
                        </div>

                      </div>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                        <Btn variant="primary" onClick={() => setViewingOutcome(null)}>Close</Btn>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}


          {/* ── USERS ─────────────────────────────────────────────────────────── */}
          {activeTab === 'users' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {users.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', borderRadius: '16px' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>👥</div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No registered users yet.</p>
                </div>
              ) : (() => {
                const usersPerPage = 5;
                const totalUserPages = Math.ceil(users.length / usersPerPage);
                const currentUsers = users.slice((userPage - 1) * usersPerPage, userPage * usersPerPage);

                return (
                  <div style={{ paddingBottom: '6rem' }}>
                    {currentUsers.map((u) => {
                      const totalSubs = u.resources?.length || 0;
                      const approvedSubs = u.resources?.filter(r => r.status === 'APPROVED' || r.status === 'FEATURED').length || 0;
                      const isBanned = u.bio === '__BANNED__';

                      return (
                        <div key={u.id} className="glass-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap', borderRadius: '12px', opacity: isBanned ? 0.6 : 1, marginBottom: '0.75rem', background: '#ffffff', border: '1px solid var(--border)' }}>
                          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1, minWidth: '220px' }}>
                            <img src={u.avatar_url} alt={u.username} style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                            <div>
                              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                                <span style={{ color: isBanned ? '#f87171' : 'var(--text-primary)', fontWeight: 700, fontSize: '1rem', textDecoration: isBanned ? 'line-through' : 'none' }}>{u.full_name}</span>
                                {isBanned && <span style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem', borderRadius: '4px', background: 'rgba(239,68,68,0.15)', color: '#f87171', fontWeight: 700, border: '1px solid rgba(239,68,68,0.3)' }}>BANNED</span>}
                                <span style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem', borderRadius: '4px', background: u.role === 'ADMIN' ? 'rgba(239,68,68,0.15)' : 'rgba(46,196,182,0.15)', color: u.role === 'ADMIN' ? '#f87171' : '#2ec4b6', fontWeight: 700, border: `1px solid ${u.role === 'ADMIN' ? 'rgba(239,68,68,0.3)' : 'rgba(46,196,182,0.3)'}` }}>
                                  {u.role}
                                </span>
                              </div>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: '4px 0 0' }}>
                                @{u.username} · Joined {new Date(u.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ textAlign: 'center' }}>
                              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{totalSubs}</div>
                              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Submissions</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#34d399' }}>{approvedSubs}</div>
                              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Approved</div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '0.5rem', minWidth: '160px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                            <a href={`https://github.com/${u.username}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                              <Btn variant="outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>GitHub ↗</Btn>
                            </a>
                            <Btn variant="primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }} onClick={() => setViewingUser(u)}>View</Btn>
                            {isBanned ? (
                              <Btn variant="success" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }} onClick={() => setUserToUnban(u)} disabled={!!actionLoading}>Unban</Btn>
                            ) : (
                              <Btn variant="danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }} onClick={() => setUserToBan(u)} disabled={!!actionLoading}>Ban</Btn>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', padding: '1rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)', position: 'fixed', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)', width: 'min(560px, 92vw)', zIndex: 50, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                      <Btn variant="previous" onClick={() => setUserPage(p => Math.max(1, p - 1))} disabled={userPage === 1} style={{ padding: '0.4rem 1rem' }}>
                        Previous
                      </Btn>
                      <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>
                        Page {userPage} of {totalUserPages || 1}
                      </span>
                      <Btn variant="next" onClick={() => setUserPage(p => Math.min(totalUserPages, p + 1))} disabled={userPage === totalUserPages || totalUserPages === 0} style={{ padding: '0.4rem 1rem' }}>
                        Next
                      </Btn>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* VIEW USER SUBMISSIONS MODAL */}
          {viewingUser && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5,8,16,0.85)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }} onClick={() => setViewingUser(null)}>
              <div
                className="glass-card"
                style={{
                  padding: '2rem',
                  borderRadius: '24px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  width: '100%',
                  maxWidth: '700px',
                  background: 'var(--bg-primary)',
                  boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.7)'
                }}
                onClick={e => e.stopPropagation()}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <img src={viewingUser.avatar_url} alt={viewingUser.username} style={{ width: '56px', height: '56px', borderRadius: '50%' }} />
                  <div>
                    <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.2rem', margin: 0 }}>{viewingUser.full_name}'s Submissions</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '4px 0 0' }}>@{viewingUser.username}</p>
                  </div>
                </div>
                <div className="custom-scrollbar" style={{ maxHeight: 'calc(80vh - 8rem)', overflowY: 'auto', paddingRight: '0.5rem' }}>
                  {allResources.filter(r => r.contributor_id === viewingUser.id).length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No submissions found for this user.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {allResources.filter(r => r.contributor_id === viewingUser.id).map(r => (
                        <div key={r.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div>
                            <Link href={`/contribute/${r.slug}`} target="_blank" style={{ color: 'var(--text-primary)', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>{r.title} ↗</Link>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '4px' }}>{r.category?.name}</div>
                          </div>
                          <StatusBadge status={r.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                  <Btn variant="primary" onClick={() => setViewingUser(null)}>Close</Btn>
                </div>
              </div>
            </div>
          )}

          {/* BAN USER MODAL */}
          {userToBan && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5,8,16,0.85)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }} onClick={() => setUserToBan(null)}>
              <div
                className="glass-card"
                style={{
                  padding: '2rem',
                  borderRadius: '24px',
                  width: 'min(400px, 90vw)',
                  background: '#ffffff',
                  border: '1px solid var(--border)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                  position: 'relative'
                }}
                onClick={e => e.stopPropagation()}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                </div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.4rem', margin: '0 0 0.5rem' }}>Ban User</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '0 0 2rem', lineHeight: '1.5' }}>
                  Are you sure you want to ban <strong>{userToBan.full_name}</strong> (@{userToBan.username})? This action will prevent them from accessing the platform.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <Btn variant="outline" onClick={() => setUserToBan(null)} style={{ flex: 1, padding: '0.75rem' }}>Cancel</Btn>
                  <Btn variant="danger" onClick={() => { handleUserAction(userToBan.id, 'ban'); setUserToBan(null); }} style={{ flex: 1, padding: '0.75rem' }}>Yes, Ban User</Btn>
                </div>
              </div>
            </div>
          )}

          {/* UNBAN USER MODAL */}
          {userToUnban && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5,8,16,0.85)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }} onClick={() => setUserToUnban(null)}>
              <div
                className="glass-card"
                style={{
                  padding: '2rem',
                  borderRadius: '24px',
                  width: 'min(400px, 90vw)',
                  background: '#ffffff',
                  border: '1px solid var(--border)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                  position: 'relative'
                }}
                onClick={e => e.stopPropagation()}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.4rem', margin: '0 0 0.5rem' }}>Unban User</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '0 0 2rem', lineHeight: '1.5' }}>
                  Are you sure you want to unban <strong>{userToUnban.full_name}</strong> (@{userToUnban.username})? They will be able to access the platform again.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <Btn variant="outline" onClick={() => setUserToUnban(null)} style={{ flex: 1, padding: '0.75rem' }}>Cancel</Btn>
                  <Btn variant="success" onClick={() => { handleUserAction(userToUnban.id, 'unban'); setUserToUnban(null); showToast(`Successfully unbanned ${userToUnban.username}!`, 'success'); }} style={{ flex: 1, padding: '0.75rem' }}>Yes, Unban</Btn>
                </div>
              </div>
            </div>
          )}

          {/* ── CONTRIBUTORS ──────────────────────────────────────────────────── */}
          {activeTab === 'contributors' && (
            <div>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: 0 }}>
                  Displays everyone who has forked resources from the website
                </p>
                <Btn variant="outline" onClick={loadContributors} disabled={ghLoading} style={{ fontSize: '0.78rem' }}>
                  {ghLoading ? (
                    <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg> Loading...</>
                  ) : (
                    <><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg> Refresh</>
                  )}
                </Btn>
              </div>

              {ghError && (
                <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  ⚠️ {ghError}
                </div>
              )}

              {/* Loading skeleton */}
              {ghLoading && !ghData && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[1, 2, 3].map(i => (
                    <div key={i} style={{ background: 'rgba(20,24,32,0.8)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '14px', padding: '1.5rem', height: '80px' }} />
                  ))}
                </div>
              )}

              {ghData && (
                <>
                  {/* ── Summary Stats ── */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
                    {[
                      { label: 'Resources Scanned', value: ghData.summary.total_resources, icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>, color: '#818cf8' },
                      { label: 'Total Forks', value: ghData.summary.total_forks, icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="6" r="3"></circle><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"></path><path d="M12 12v3"></path></svg>, color: '#06b6d4' },
                      { label: 'Unique Forkers', value: ghData.summary.unique_forkers, icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>, color: '#34d399' },
                    ].map(({ label, value, icon, color }) => (
                      <div key={label} style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ fontSize: '1.1rem' }}>{icon}</div>
                        <div style={{ fontSize: '1.6rem', fontWeight: 700, color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{value}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 500 }}>{label}</div>
                      </div>
                    ))}
                  </div>

                  {/* ── Per-Resource Fork View ── */}
                  <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.7 }}>
                    Resources & Forks
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                    {(() => {
                      const cResPerPage = 5;
                      const resourcesList = ghData.resources?.filter(r => r.repoInfo) || [];
                      const totalCResPages = Math.ceil(resourcesList.length / cResPerPage);
                      const currentCRes = resourcesList.slice((contribResourcePage - 1) * cResPerPage, contribResourcePage * cResPerPage);
                      return (
                        <>
                          {currentCRes.map(r => {
                            const appResource = allResources.find(ar => ar.id === r.id);
                            const resourceOwner = users.find(u => u.id === appResource?.contributor_id);
                            const isOwnerBanned = resourceOwner?.bio === '__BANNED__';

                            return (
                              <div key={r.id} style={{ background: isOwnerBanned ? 'rgba(239, 68, 68, 0.02)' : '#ffffff', border: isOwnerBanned ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid var(--border)', borderRadius: '12px', padding: '1rem 1.25rem', opacity: isOwnerBanned ? 0.7 : 1 }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: r.forkers.length > 0 ? '0.75rem' : 0 }}>
                                  <div>
                                    <a href={r.github_url} target="_blank" rel="noopener noreferrer"
                                      style={{ color: isOwnerBanned ? '#ef4444' : 'var(--text-primary)', fontWeight: 700, fontSize: '0.88rem', textDecoration: isOwnerBanned ? 'line-through' : 'none' }}>
                                      {r.title} ↗ {isOwnerBanned && <span style={{ fontSize: '0.65rem', fontWeight: 'bold', background: '#ef4444', color: 'white', padding: '2px 6px', borderRadius: '4px', marginLeft: '6px', textDecoration: 'none', display: 'inline-block' }}>BANNED</span>}
                                    </a>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginTop: '2px', textDecoration: isOwnerBanned ? 'line-through' : 'none' }}>
                                      {r.owner}/{r.repo}
                                    </div>
                                  </div>
                                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0, alignItems: 'center' }}>
                                    <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(99,102,241,0.1)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                      <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                      {r.repoInfo.stargazers_count}
                                    </span>
                                    <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                      <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="6" r="3"></circle><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"></path><path d="M12 12v3"></path></svg>
                                      {r.repoInfo.forks_count} forks
                                    </span>
                                  </div>
                                </div>

                                {/* Forkers avatars */}
                                {r.forkers.length > 0 ? (
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Forked by:</span>
                                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                                      {r.forkers.map(f => {
                                        const isBanned = users.some(u => u.username === f.login && u.bio === '__BANNED__');
                                        return (
                                          <a key={f.login} href={f.profile_url} target="_blank" rel="noopener noreferrer"
                                            title={isBanned ? `${f.login} (Banned)` : f.login} style={{ textDecoration: 'none' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '2px 8px 2px 2px', background: isBanned ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.04)', border: isBanned ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', opacity: isBanned ? 0.7 : 1 }}>
                                              <img src={f.avatar_url} alt={f.login} width={18} height={18}
                                                style={{ borderRadius: '50%', objectFit: 'cover', filter: isBanned ? 'grayscale(100%)' : 'none' }}
                                                onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${f.login}&background=${isBanned ? 'ef4444' : '6366f1'}&color=fff&size=18`; }}
                                              />
                                              <span style={{ color: isBanned ? '#ef4444' : 'var(--text-secondary)', fontSize: '0.7rem', fontWeight: 500, textDecoration: isBanned ? 'line-through' : 'none' }}>{f.login}</span>
                                            </div>
                                          </a>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ) : (
                                  <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontStyle: 'italic' }}>
                                    No forks tracked yet
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          {totalCResPages > 1 && (
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', padding: '1rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)', marginTop: '0.5rem' }}>
                              <Btn variant="previous" onClick={() => setContribResourcePage(p => Math.max(1, p - 1))} disabled={contribResourcePage === 1} style={{ padding: '0.4rem 1rem' }}>Previous</Btn>
                              <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Page {contribResourcePage} of {totalCResPages}</span>
                              <Btn variant="next" onClick={() => setContribResourcePage(p => Math.min(totalCResPages, p + 1))} disabled={contribResourcePage === totalCResPages} style={{ padding: '0.4rem 1rem' }}>Next</Btn>
                            </div>
                          )}
                        </>
                      );
                    })()}

                    {ghData.resources?.length === 0 && (
                      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem', display: 'flex', justifyContent: 'center' }}>
                          <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                        </div>
                        <p>No approved resources found. Approve some resources first.</p>
                      </div>
                    )}
                  </div>

                  {/* ── Leaderboard ── */}
                  {ghData.leaderboard?.length > 0 && (
                    <>
                      <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.7 }}>
                        Top Forkers Leaderboard
                      </h3>
                      {(() => {
                        const lPerPage = 5;
                        const totalLPages = Math.ceil(ghData.leaderboard.length / lPerPage);
                        const currentL = ghData.leaderboard.slice((contribLeaderboardPage - 1) * lPerPage, contribLeaderboardPage * lPerPage);
                        return (
                          <>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem' }}>
                              {currentL.map((ghUser, idx) => {
                                const isBanned = users.some(u => u.username === ghUser.login && u.bio === '__BANNED__');
                                return (
                                  <a key={ghUser.login} href={ghUser.profile_url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                    <div style={{ background: isBanned ? 'rgba(239, 68, 68, 0.05)' : '#ffffff', border: isBanned ? '1px solid rgba(239, 68, 68, 0.3)' : (idx === 0 && contribLeaderboardPage === 1 ? '1px solid #2ec4b6' : '1px solid var(--border)'), borderRadius: '12px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.9rem', boxShadow: idx === 0 && contribLeaderboardPage === 1 ? '0 4px 10px rgba(46, 196, 182, 0.1)' : 'none', opacity: isBanned ? 0.7 : 1 }}>
                                      <div style={{ minWidth: 28, height: 28, borderRadius: '50%', background: isBanned ? 'rgba(239,68,68,0.1)' : (idx === 0 && contribLeaderboardPage === 1 ? 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' : 'rgba(0,0,0,0.05)'), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700, color: isBanned ? '#ef4444' : (idx === 0 && contribLeaderboardPage === 1 ? '#fff' : 'var(--text-muted)'), border: idx > 0 || contribLeaderboardPage > 1 ? '1px solid rgba(0,0,0,0.08)' : 'none', flexShrink: 0 }}>
                                        #{((contribLeaderboardPage - 1) * lPerPage) + idx + 1}
                                      </div>
                                      <img src={ghUser.avatar_url} alt={ghUser.login} width={36} height={36}
                                        style={{ borderRadius: '50%', objectFit: 'cover', flexShrink: 0, filter: isBanned ? 'grayscale(100%)' : 'none' }}
                                        onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${ghUser.login}&background=${isBanned ? 'ef4444' : '1f6fb2'}&color=fff`; }}
                                      />
                                      <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ color: isBanned ? '#ef4444' : 'var(--text-primary)', fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textDecoration: isBanned ? 'line-through' : 'none' }}>{ghUser.login} {isBanned && <span style={{ fontSize: '0.65rem', fontWeight: 'bold', background: '#ef4444', color: 'white', padding: '2px 6px', borderRadius: '4px', marginLeft: '6px', textDecoration: 'none', display: 'inline-block' }}>BANNED</span>}</div>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', textDecoration: isBanned ? 'line-through' : 'none' }}>Forked {ghUser.count} resource{ghUser.count !== 1 ? 's' : ''}</div>
                                      </div>
                                      <span style={{ padding: '0.2rem 0.6rem', background: isBanned ? 'rgba(239, 68, 68, 0.1)' : 'rgba(46, 196, 182, 0.1)', color: isBanned ? '#ef4444' : '#2ec4b6', border: isBanned ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(46, 196, 182, 0.2)', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 700, flexShrink: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="6" r="3"></circle><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"></path><path d="M12 12v3"></path></svg>
                                        {ghUser.count}
                                      </span>
                                    </div>
                                  </a>
                                );
                              })}
                            </div>
                            {totalLPages > 1 && (
                              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', padding: '1rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)', marginTop: '1rem' }}>
                                <Btn variant="previous" onClick={() => setContribLeaderboardPage(p => Math.max(1, p - 1))} disabled={contribLeaderboardPage === 1} style={{ padding: '0.4rem 1rem' }}>Previous</Btn>
                                <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Page {contribLeaderboardPage} of {totalLPages}</span>
                                <Btn variant="next" onClick={() => setContribLeaderboardPage(p => Math.min(totalLPages, p + 1))} disabled={contribLeaderboardPage === totalLPages} style={{ padding: '0.4rem 1rem' }}>Next</Btn>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {/* ── REGISTRATIONS ────────────────────────────────────────────────── */}
          {activeTab === 'registrations' && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1.4rem' }}>
                Event Registrations
              </h2>
              {registrations.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', background: '#ffffff', borderRadius: '16px', border: '1px dashed var(--border)' }}>
                  <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ color: 'var(--text-muted)', margin: '0 auto 1rem' }}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  <h3 style={{ margin: '0 0 0.5rem', color: 'var(--text-primary)' }}>No Registrations Found</h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>When users register for events, they will appear here.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {Object.entries(
                    registrations.reduce((acc, reg) => {
                      const meetId = reg.meeting_id;
                      if (!acc[meetId]) acc[meetId] = { title: reg.meeting?.title || 'Unknown Event', regs: [] };
                      acc[meetId].regs.push(reg);
                      return acc;
                    }, {})
                  ).map(([meetId, group]) => (
                    <div key={meetId} style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                      <div
                        onClick={() => setExpandedRegs(prev => ({ ...prev, [meetId]: !prev[meetId] }))}
                        style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: expandedRegs[meetId] ? 'var(--bg-secondary)' : '#ffffff', transition: 'background 0.2s' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 800 }}>
                            {group.regs.length} Registered
                          </div>
                          <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                            {group.title}
                          </h3>
                        </div>
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ transform: expandedRegs[meetId] ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease', color: 'var(--text-muted)' }}><polyline points="6 9 12 15 18 9"></polyline></svg>
                      </div>

                      {expandedRegs[meetId] && (
                        <div style={{ borderTop: '1px solid var(--border)', overflowX: 'auto' }}>
                          <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse' }}>
                            <thead style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                              <tr>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.05em', width: '25%' }}>Date</th>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.05em', width: '35%' }}>Name</th>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.05em', width: '40%' }}>Contact Info</th>
                              </tr>
                            </thead>
                            <tbody>
                              {group.regs.map((reg, idx) => (
                                <tr key={reg.id} style={{ borderBottom: idx === group.regs.length - 1 ? 'none' : '1px solid var(--border)', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                  <td style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                                    {new Date(reg.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}<br />
                                    <span style={{ fontSize: '0.75rem' }}>{new Date(reg.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                                  </td>
                                  <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{reg.name}</div>
                                  </td>
                                  <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                      <a href={`mailto:${reg.email}`} style={{ color: '#1f6fb2', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                        {reg.email}
                                      </a>
                                      {reg.phone && (
                                        <a href={`tel:${reg.phone}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                          {reg.phone}
                                        </a>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── STUDENT REGISTRATIONS ────────────────────────────────────── */}
          {activeTab === 'student_registrations' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', margin: '0 0 0.35rem', fontSize: '1.4rem', fontWeight: 700 }}>
                    Student Register
                  </h2>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Student projects & registrations submitted for the National Innovation Showcase 2026.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  {/* ON / OFF Toggle for Registration Closed */}
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '8px',
                    background: isRegistrationClosed ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    border: isRegistrationClosed ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)',
                  }}>
                    <span style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: isRegistrationClosed ? '#dc2626' : '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <span>{isRegistrationClosed ? '🔒' : '🔓'}</span>
                      <span>{isRegistrationClosed ? 'Registration Closed' : 'Registration Open'}</span>
                    </span>

                    {/* The Toggle Switch button */}
                    <button
                      type="button"
                      disabled={togglingRegistration}
                      onClick={handleToggleRegistrationStatus}
                      style={{
                        position: 'relative',
                        width: '48px',
                        height: '24px',
                        borderRadius: '12px',
                        background: isRegistrationClosed ? 'linear-gradient(135deg, #ef4444, #dc2626)' : '#94a3b8',
                        border: 'none',
                        cursor: togglingRegistration ? 'wait' : 'pointer',
                        transition: 'all 0.25s ease',
                        padding: '2px',
                        display: 'flex',
                        alignItems: 'center',
                        boxShadow: isRegistrationClosed ? '0 0 10px rgba(239, 68, 68, 0.5)' : 'none',
                      }}
                      title={isRegistrationClosed ? 'Click to turn OFF (Reopen Registration)' : 'Click to turn ON (Close Registration)'}
                    >
                      <span
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: '#ffffff',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                          transform: isRegistrationClosed ? 'translateX(24px)' : 'translateX(0px)',
                          transition: 'transform 0.25s ease',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '8px',
                          fontWeight: 900,
                          color: isRegistrationClosed ? '#dc2626' : '#64748b',
                        }}
                      >
                        {isRegistrationClosed ? 'ON' : 'OFF'}
                      </span>
                    </button>
                  </div>

                  {/* ON / OFF Toggle for Top 10 Showcase Button Visibility on Home Page */}
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '8px',
                    background: isTop10Active ? 'rgba(245, 158, 11, 0.12)' : 'rgba(100, 116, 139, 0.1)',
                    border: isTop10Active ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid rgba(100, 116, 139, 0.25)',
                  }}>
                    <span style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: isTop10Active ? '#b45309' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <span>🏆</span>
                      <span>Public Voting: {isTop10Active ? 'ON' : 'OFF'}</span>
                    </span>

                    {/* The Toggle Switch button */}
                    <button
                      type="button"
                      disabled={togglingTop10}
                      onClick={handleToggleTop10Status}
                      role="switch"
                      aria-label="Public Voting and Top 10"
                      aria-checked={isTop10Active}
                      style={{
                        position: 'relative',
                        width: '48px',
                        height: '24px',
                        borderRadius: '12px',
                        background: isTop10Active ? 'linear-gradient(135deg, #f59e0b, #ea580c)' : '#94a3b8',
                        border: 'none',
                        cursor: togglingTop10 ? 'wait' : 'pointer',
                        transition: 'all 0.25s ease',
                        padding: '2px',
                        display: 'flex',
                        alignItems: 'center',
                        boxShadow: isTop10Active ? '0 0 10px rgba(245, 158, 11, 0.6)' : 'none',
                      }}
                      title="Show or hide Vote buttons on registered projects and the Top 10 showcase link"
                    >
                      <span
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: '#ffffff',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                          transform: isTop10Active ? 'translateX(24px)' : 'translateX(0px)',
                          transition: 'transform 0.25s ease',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '8px',
                          fontWeight: 900,
                          color: isTop10Active ? '#ea580c' : '#64748b',
                        }}
                      >
                        {isTop10Active ? 'ON' : 'OFF'}
                      </span>
                    </button>
                  </div>

                  {/* Countdown Deadline Date Setting Button */}
                  <button
                    type="button"
                    onClick={() => setShowDeadlineModal(true)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(46, 196, 182, 0.12))',
                      color: '#0284c7',
                      border: '1px solid rgba(14, 165, 233, 0.35)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    title="Change live countdown timer deadline date"
                  >
                    <span>⏱️</span>
                    <span style={{ color: '#64748b', fontWeight: 600 }}>Countdown:</span>
                    <span style={{ color: '#0369a1', fontWeight: 800 }}>
                      {(() => {
                        try {
                          const d = new Date(countdownDeadline);
                          if (isNaN(d.getTime())) return '21 Nov 2026';
                          return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
                        } catch {
                          return '21 Nov 2026';
                        }
                      })()}
                    </span>
                    <span style={{ background: '#0284c7', color: '#fff', fontSize: '9px', fontWeight: 800, padding: '1px 5px', borderRadius: '4px', textTransform: 'uppercase' }}>
                      Edit
                    </span>
                  </button>

                  {/* All Public Voters Master Button */}
                  <button
                    type="button"
                    onClick={() => handleOpenProjectVoters({ id: '', title: 'All Contest Projects', lead_student: 'Public Voters Master Log', institution: 'PiBi Open Intelligence Showcase' })}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(234, 88, 12, 0.12))',
                      color: '#b45309',
                      border: '1px solid rgba(245, 158, 11, 0.35)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    title="View master audit of all voters across all projects"
                  >
                    <span>👥</span>
                    <span>All Public Voters</span>
                    <span style={{
                      background: '#f59e0b',
                      color: '#ffffff',
                      fontSize: '0.7rem',
                      fontWeight: 900,
                      padding: '1px 6px',
                      borderRadius: '10px'
                    }}>
                      {studentRegistrations.reduce((acc, s) => acc + (s.votes_count || 0), 0)}
                    </span>
                  </button>

                  <a
                    href="/top-10"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '0.5rem 0.9rem', borderRadius: '8px',
                      background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.15))',
                      color: '#d97706',
                      border: '1px solid rgba(245, 158, 11, 0.4)', fontSize: '0.8rem',
                      fontWeight: 700, textDecoration: 'none', transition: 'all 0.2s',
                    }}
                  >
                    <span>🏆 View Public Top 10 Showcase</span>
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                  <a
                    href="/students"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '0.5rem 0.9rem', borderRadius: '8px',
                      background: 'rgba(31, 111, 178, 0.08)', color: '#1f6fb2',
                      border: '1px solid rgba(31, 111, 178, 0.2)', fontSize: '0.8rem',
                      fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s',
                    }}
                  >
                    <span>View Student Portal</span>
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                  <button
                    onClick={loadData}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '0.5rem 0.9rem', borderRadius: '8px',
                      background: '#ffffff', color: 'var(--text-secondary)',
                      border: '1px solid var(--border)', fontSize: '0.8rem',
                      fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                    }}
                  >
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path></svg>
                    Refresh
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <button type="button" role="switch" aria-checked={isFinalTop10Published}
                  disabled={publishingFinalTop10} onClick={handleToggleFinalTop10}
                  className="cursor-pointer rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-bold text-orange-900 disabled:opacity-50">
                  🏆 Final Top 10: {publishingFinalTop10 ? 'Saving…' : isFinalTop10Published ? 'ON' : 'OFF'}
                </button>
              </div>
              <WhatsAppVotingCampaign />

              {/* KPI Stat Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Total Registered</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
                    {studentRegistrations.length}
                  </div>
                </div>
                <div style={{ background: '#ffffff', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '12px', padding: '1rem', boxShadow: '0 2px 4px rgba(245,158,11,0.05)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Pending Review</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f59e0b', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
                    {studentRegistrations.filter(s => (s.status || 'PENDING') === 'PENDING').length}
                  </div>
                </div>
                <div style={{ background: '#ffffff', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '12px', padding: '1rem', boxShadow: '0 2px 4px rgba(16,185,129,0.05)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Approved</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#10b981', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
                    {studentRegistrations.filter(s => s.status === 'APPROVED').length}
                  </div>
                </div>
                <div style={{ background: '#ffffff', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '12px', padding: '1rem', boxShadow: '0 2px 4px rgba(239,68,68,0.05)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Rejected</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ef4444', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
                    {studentRegistrations.filter(s => s.status === 'REJECTED').length}
                  </div>
                </div>
                <div style={{ background: '#ffffff', border: '1px solid rgba(245,158,11,0.35)', borderRadius: '12px', padding: '1rem', boxShadow: '0 2px 4px rgba(245,158,11,0.08)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>⭐</span> Top 10 Finalists
                  </div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#b45309', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
                    {studentRegistrations.filter(s => s.is_top_10).length}
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#d97706', marginLeft: '6px' }}>
                      ({studentRegistrations.reduce((acc, s) => acc + (s.votes_count || 0), 0)} votes)
                    </span>
                  </div>
                </div>
                <div style={{ background: '#ffffff', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '12px', padding: '1rem', boxShadow: '0 2px 4px rgba(16,185,129,0.06)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>✉️</span> Emails Sent
                  </div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#059669', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
                    {studentRegistrations.filter(s => s.is_email_sent).length}
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginLeft: '6px' }}>
                      / {studentRegistrations.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Filters and Search Bar */}
              <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                {/* Search */}
                <div style={{ position: 'relative', flex: '1 1 260px', minWidth: '220px' }}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <input
                    type="text"
                    placeholder="Search by student, PIN, reg ID, college, title..."
                    value={studentSearch}
                    onChange={e => setStudentSearch(e.target.value)}
                    style={{
                      width: '100%', padding: '0.55rem 1rem 0.55rem 2.25rem',
                      borderRadius: '8px', border: '1px solid var(--border)',
                      fontSize: '0.85rem', color: 'var(--text-primary)',
                      background: 'var(--bg-secondary, #f8fafc)', outline: 'none'
                    }}
                  />
                  {studentSearch && (
                    <button
                      onClick={() => setStudentSearch('')}
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Status Tabs */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', background: 'var(--bg-secondary, #f8fafc)', padding: '4px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                  {[
                    { key: 'ALL', label: 'All' },
                    { key: 'PENDING', label: 'Pending' },
                    { key: 'APPROVED', label: 'Approved' },
                    { key: 'REJECTED', label: 'Rejected' },
                    { key: 'TOP_10', label: '⭐ Top 10' },
                    { key: 'EMAIL_SENT', label: '✉️ Mail Sent' },
                    { key: 'EMAIL_PENDING', label: '⏳ Mail Pending' },
                  ].map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setStudentStatusFilter(tab.key)}
                      style={{
                        padding: '0.4rem 0.8rem', borderRadius: '7px',
                        border: 'none', fontSize: '0.78rem', fontWeight: 600,
                        cursor: 'pointer', transition: 'all 0.15s',
                        background: studentStatusFilter === tab.key ? 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' : 'transparent',
                        color: studentStatusFilter === tab.key ? '#ffffff' : 'var(--text-secondary)',
                        boxShadow: studentStatusFilter === tab.key ? '0 2px 6px rgba(31, 111, 178, 0.2)' : 'none',
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Category Dropdown */}
                <div>
                  <select
                    value={studentCategoryFilter}
                    onChange={e => setStudentCategoryFilter(e.target.value)}
                    style={{
                      padding: '0.55rem 0.9rem', borderRadius: '8px',
                      border: '1px solid var(--border)', fontSize: '0.82rem',
                      color: 'var(--text-primary)', background: '#ffffff',
                      cursor: 'pointer', outline: 'none'
                    }}
                  >
                    <option value="ALL">All Categories</option>
                    <option value="AI & ML">AI & ML</option>
                    <option value="Robotics & GreenTech">Robotics & GreenTech</option>
                    <option value="Cybersecurity & Web3">Cybersecurity & Web3</option>
                    <option value="IoT & Hardware">IoT & Hardware</option>
                    <option value="Healthcare & Assistive">Healthcare & Assistive</option>
                  </select>
                </div>
              </div>

              {/* Submissions List */}
              {(() => {
                const filtered = studentRegistrations.filter(p => {
                  if (studentStatusFilter === 'TOP_10') {
                    if (!p.is_top_10) return false;
                  } else if (studentStatusFilter === 'EMAIL_SENT') {
                    if (!p.is_email_sent) return false;
                  } else if (studentStatusFilter === 'EMAIL_PENDING') {
                    if (p.is_email_sent) return false;
                  } else if (studentStatusFilter !== 'ALL' && (p.status || 'PENDING') !== studentStatusFilter) {
                    return false;
                  }
                  if (studentCategoryFilter !== 'ALL' && p.category !== studentCategoryFilter) {
                    return false;
                  }
                  if (studentSearch.trim()) {
                    const q = studentSearch.toLowerCase();
                    const matchPin = p.security_pin && String(p.security_pin).includes(q);
                    const matchRegId = p.registration_id && p.registration_id.toLowerCase().includes(q);
                    const matchLead = p.lead_student?.toLowerCase().includes(q);
                    const matchInst = p.institution?.toLowerCase().includes(q);
                    const matchEmail = p.email?.toLowerCase().includes(q);
                    const matchPhone = p.phone?.toLowerCase().includes(q);
                    const matchDept = p.dept?.toLowerCase().includes(q);
                    const matchYear = p.year?.toLowerCase().includes(q);
                    const matchDob = p.dob?.toLowerCase().includes(q);
                    const matchProblem = p.problem_statement?.toLowerCase().includes(q);
                    const matchSolution = p.solution?.toLowerCase().includes(q);
                    const matchUsp = p.usp?.toLowerCase().includes(q);
                    const matchOutcome = p.outcome?.toLowerCase().includes(q);
                    const matchTitle = p.title?.toLowerCase().includes(q);
                    const matchTagline = p.tagline?.toLowerCase().includes(q);
                    const matchPitch = p.pitch?.toLowerCase().includes(q);
                    const matchDesc = p.description?.toLowerCase().includes(q);
                    const matchTags = Array.isArray(p.tags) && p.tags.some(t => t.toLowerCase().includes(q));
                    const matchTeam = Array.isArray(p.team_members) && p.team_members.some(m => m.toLowerCase().includes(q));
                    return matchPin || matchRegId || matchLead || matchInst || matchEmail || matchPhone || matchDept || matchYear || matchDob || matchProblem || matchSolution || matchUsp || matchOutcome || matchTitle || matchTagline || matchPitch || matchDesc || matchTags || matchTeam;
                  }
                  return true;
                });

                if (filtered.length === 0) {
                  return (
                    <div style={{ padding: '3.5rem 1.5rem', textAlign: 'center', background: '#ffffff', borderRadius: '16px', border: '1px dashed var(--border)' }}>
                      <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(31, 111, 178, 0.1)', color: '#1f6fb2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                      </div>
                      <h3 style={{ margin: '0 0 0.5rem', color: 'var(--text-primary)', fontSize: '1.15rem' }}>
                        {studentRegistrations.length === 0 ? 'No Student Registrations Yet' : 'No Matching Registrations'}
                      </h3>
                      <p style={{ margin: '0 0 1.25rem', color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '420px', marginLeft: 'auto', marginRight: 'auto' }}>
                        {studentRegistrations.length === 0
                          ? 'When students submit their project entry from the Student Showcase page modal, their submissions will be listed here.'
                          : 'Try clearing your search query or switching filters to see other registrations.'}
                      </p>
                      {studentRegistrations.length === 0 && (
                        <a
                          href="/students"
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '0.6rem 1.25rem', borderRadius: '8px',
                            background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)',
                            color: '#ffffff', fontWeight: 600, fontSize: '0.85rem',
                            textDecoration: 'none', boxShadow: '0 4px 10px rgba(31, 111, 178, 0.2)'
                          }}
                        >
                          Go to Student Portal to Test Submit ↗
                        </a>
                      )}
                    </div>
                  );
                }

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filtered.map(proj => {
                      const isPending = (proj.status || 'PENDING') === 'PENDING';
                      const isApproved = proj.status === 'APPROVED';
                      const isRejected = proj.status === 'REJECTED';

                      return (
                        <div
                          key={proj.id}
                          style={{
                            background: '#ffffff',
                            borderRadius: '16px',
                            border: '1px solid var(--border)',
                            padding: '1.5rem',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                          }}
                        >
                          {/* Card Header Row */}
                          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                              <span style={{
                                background: 'linear-gradient(135deg, rgba(31, 111, 178, 0.1), rgba(46, 196, 182, 0.1))',
                                color: '#1f6fb2', border: '1px solid rgba(31, 111, 178, 0.2)',
                                padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2px'
                              }}>
                                {proj.domain || proj.category || 'AI & ML'}
                              </span>

                              {/* Status Badge */}
                              {isPending && (
                                <span style={{
                                  background: 'rgba(245, 158, 11, 0.12)', color: '#d97706',
                                  border: '1px solid rgba(245, 158, 11, 0.3)',
                                  padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700,
                                  display: 'inline-flex', alignItems: 'center', gap: '5px'
                                }}>
                                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f59e0b' }}></span>
                                  Pending Review
                                </span>
                              )}
                              {isApproved && (
                                <span style={{
                                  background: 'rgba(16, 185, 129, 0.12)', color: '#059669',
                                  border: '1px solid rgba(16, 185, 129, 0.3)',
                                  padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700,
                                  display: 'inline-flex', alignItems: 'center', gap: '5px'
                                }}>
                                  <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                  Approved
                                </span>
                              )}
                              {isRejected && (
                                <span style={{
                                  background: 'rgba(239, 68, 68, 0.12)', color: '#dc2626',
                                  border: '1px solid rgba(239, 68, 68, 0.3)',
                                  padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700,
                                  display: 'inline-flex', alignItems: 'center', gap: '5px'
                                }}>
                                  <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                  Rejected
                                </span>
                              )}
                              {proj.is_top_10 && (
                                <span style={{
                                  background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(251, 191, 36, 0.25))',
                                  color: '#b45309', border: '1px solid rgba(245, 158, 11, 0.4)',
                                  padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800,
                                  display: 'inline-flex', alignItems: 'center', gap: '5px'
                                }}>
                                  <span>⭐</span> Top 10 Finalist ({proj.votes_count || 0} votes)
                                </span>
                              )}

                              {/* Email Dispatch Status Badge */}
                              {proj.is_email_sent ? (
                                <span
                                  style={{
                                    background: 'rgba(16, 185, 129, 0.12)',
                                    color: '#059669',
                                    border: '1px solid rgba(16, 185, 129, 0.35)',
                                    padding: '3px 10px',
                                    borderRadius: '20px',
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                  }}
                                  title={proj.email_sent_at ? `PIN Confirmation Email sent on ${new Date(proj.email_sent_at).toLocaleString('en-IN')}` : 'Confirmation PIN Email Sent'}
                                >
                                  <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                  <span>Mail Sent</span>
                                  {proj.security_pin && (
                                    <span style={{ opacity: 0.9, fontWeight: 800, fontSize: '0.68rem', background: 'rgba(16, 185, 129, 0.2)', padding: '1px 5px', borderRadius: '4px' }}>
                                      PIN: {proj.security_pin}
                                    </span>
                                  )}
                                </span>
                              ) : (
                                <span
                                  style={{
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    color: '#dc2626',
                                    border: '1px solid rgba(239, 68, 68, 0.3)',
                                    padding: '3px 10px',
                                    borderRadius: '20px',
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                  }}
                                  title="PIN email has not been sent yet"
                                >
                                  <span>⚠️</span>
                                  <span>Mail Not Sent</span>
                                </span>
                              )}
                            </div>

                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                              <span>
                                {proj.created_at ? new Date(proj.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Recent'}
                              </span>
                              <Btn variant="outline" onClick={() => {
                                setStudentEditError('');
                                setEditingStudentProject(proj);
                              }}>
                                Edit Registration
                              </Btn>
                            </div>
                          </div>

                          {/* Title & Pitch / Tagline */}
                          <div>
                            <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 800 }}>
                              {proj.title}
                            </h3>
                            {(proj.pitch || proj.tagline) && (
                              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                                "{proj.pitch || proj.tagline}"
                              </p>
                            )}
                          </div>

                          {/* Student Details Grid (Step 1 info) */}
                          <div style={{
                            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                            gap: '0.85rem 1.15rem', padding: '1rem 1.15rem', background: 'var(--bg-secondary, #f8fafc)',
                            borderRadius: '12px', border: '1px solid var(--border)'
                          }}>
                            <div style={{ minWidth: 0, overflow: 'hidden' }}>
                              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Lead Student</div>
                              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                <span>👤</span>
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.lead_student}</span>
                              </div>
                            </div>

                            <div style={{ minWidth: 0, overflow: 'hidden' }}>
                              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>College / University</div>
                              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={proj.institution}>
                                <span>🏛️</span>
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.institution}</span>
                              </div>
                            </div>

                            {(proj.city || proj.state) && (
                              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>City / District</div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#4f46e5', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  <span>📍</span>
                                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.city || proj.state}</span>
                                </div>
                              </div>
                            )}

                            {proj.email && (
                              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Email Address</div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0, overflow: 'hidden' }}>
                                  <span style={{ flexShrink: 0 }}>✉️</span>
                                  <a
                                    href={`mailto:${proj.email}`}
                                    style={{
                                      color: '#1f6fb2',
                                      textDecoration: 'none',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                      display: 'inline-block',
                                      maxWidth: '100%',
                                    }}
                                    title={proj.email}
                                  >
                                    {proj.email}
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => handleEditStudentEmail(proj)}
                                    title="Edit Email Address"
                                    style={{
                                      background: 'none',
                                      border: 'none',
                                      cursor: 'pointer',
                                      fontSize: '0.72rem',
                                      padding: '0 2px',
                                      opacity: 0.7,
                                    }}
                                  >
                                    ✏️
                                  </button>
                                </div>
                              </div>
                            )}

                            {proj.phone && (
                              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Phone Number</div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0, whiteSpace: 'nowrap' }}>
                                  <span style={{ flexShrink: 0 }}>📞</span>
                                  <a href={`tel:${proj.phone}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                                    {proj.phone}
                                  </a>
                                </div>
                              </div>
                            )}

                            {proj.dept && (
                              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Department</div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  <span>🎓</span>
                                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.dept}</span>
                                </div>
                              </div>
                            )}

                            {proj.year && (
                              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Year of Study</div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  <span>📚</span>
                                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.year}</span>
                                </div>
                              </div>
                            )}

                            {proj.dob && (
                              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Date of Birth (D.O.B)</div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  <span>📅</span>
                                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.dob}</span>
                                </div>
                              </div>
                            )}

                            {/* Security PIN & Reg ID */}
                            <div style={{ minWidth: 0, overflow: 'hidden' }}>
                              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Security PIN & Reg ID</div>
                              <div style={{ fontSize: '0.88rem', fontWeight: 700, marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span>🔑</span>
                                <span style={{ fontFamily: 'monospace', color: '#0e3869', background: '#edfbfc', padding: '1px 7px', borderRadius: '4px', border: '1px solid #cceef3', letterSpacing: '0.05em' }}>
                                  PIN: {proj.security_pin || '----'}
                                </span>
                                {proj.registration_id && (
                                  <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }} title={proj.registration_id}>
                                    ({proj.registration_id})
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Email Status & Timestamp */}
                            <div style={{ minWidth: 0, overflow: 'hidden' }}>
                              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>Email Dispatch Status</div>
                              <div style={{ fontSize: '0.88rem', fontWeight: 700, marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span>✉️</span>
                                {proj.is_email_sent ? (
                                  <span style={{ color: '#059669', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.84rem' }}>
                                    <span>Sent ✓</span>
                                    {proj.email_sent_at && (
                                      <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 500 }}>
                                        ({new Date(proj.email_sent_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })})
                                      </span>
                                    )}
                                  </span>
                                ) : (
                                  <span style={{ color: '#dc2626', fontSize: '0.84rem' }}>
                                    ⚠️ Not Sent (Pending)
                                  </span>
                                )}
                              </div>
                            </div>
                            {Array.isArray(proj.team_members) && proj.team_members.length > 0 && (
                              <div style={{ gridColumn: '1 / -1' }}>
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em', marginBottom: '4px' }}>Team Members</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                  {proj.team_members.map((member, i) => (
                                    <span key={i} style={{ fontSize: '0.78rem', background: '#ffffff', border: '1px solid var(--border)', padding: '2px 8px', borderRadius: '6px', color: 'var(--text-primary)' }}>
                                      👥 {member}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Problem & Solution Highlights (Step 2 info) */}
                          {(proj.problem_statement || proj.solution) && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                              {proj.problem_statement && (
                                <div style={{ padding: '0.85rem 1rem', background: 'rgba(239, 68, 68, 0.04)', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                                  <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#dc2626', letterSpacing: '0.04em', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <span>🔴</span> Problem Statement
                                  </div>
                                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
                                    {proj.problem_statement}
                                  </p>
                                </div>
                              )}
                              {proj.solution && (
                                <div style={{ padding: '0.85rem 1rem', background: 'rgba(16, 185, 129, 0.04)', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                                  <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#059669', letterSpacing: '0.04em', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <span>🟢</span> Proposed Solution
                                  </div>
                                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
                                    {proj.solution}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {/* USP & Outcome (Step 2 info) */}
                          {(proj.usp || proj.outcome) && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.65rem' }}>
                              {proj.usp && (
                                <div style={{ padding: '0.65rem 0.95rem', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '9px', fontSize: '0.82rem' }}>
                                  <strong style={{ color: '#b45309', display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '2px' }}>
                                    ⚡ Unique Value Proposition (UVP)
                                  </strong>
                                  <span style={{ color: '#78350f', lineHeight: 1.45 }}>{proj.usp}</span>
                                </div>
                              )}
                              {proj.outcome && (
                                <div style={{ padding: '0.65rem 0.95rem', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '9px', fontSize: '0.82rem' }}>
                                  <strong style={{ color: '#166534', display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '2px' }}>
                                    🎯 Expected Outcome & Impact
                                  </strong>
                                  <span style={{ color: '#14532d', lineHeight: 1.45 }}>{proj.outcome}</span>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Technical Architecture Summary */}
                          {proj.technical_summary && (
                            <div style={{ padding: '0.7rem 0.95rem', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '9px', fontSize: '0.82rem' }}>
                              <strong style={{ color: '#334155', display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '3px' }}>
                                🛠️ Technical Architecture / Stack
                              </strong>
                              <span style={{ color: '#475569', lineHeight: 1.5, fontFamily: 'monospace', fontSize: '0.8rem' }}>{proj.technical_summary}</span>
                            </div>
                          )}

                          {/* Description excerpt (if not duplicated) */}
                          {proj.description && !proj.problem_statement && (
                            <p style={{
                              margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6,
                              display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                            }}>
                              {proj.description}
                            </p>
                          )}

                          {/* Tech Stack Chips */}
                          {Array.isArray(proj.tags) && proj.tags.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                              {proj.tags.map((tag, i) => (
                                <span key={i} style={{ fontSize: '0.72rem', background: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Action Toolbar */}
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                            {/* External Deliverable Links (Step 3 info) */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                              {proj.demo_url && proj.demo_url !== proj.presentation_url && proj.demo_url !== proj.video_url && proj.demo_url !== proj.github_url && (
                                <a
                                  href={proj.demo_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                                    padding: '0.4rem 0.8rem', borderRadius: '7px',
                                    background: 'rgba(31, 111, 178, 0.1)', color: '#1f6fb2',
                                    border: '1px solid rgba(31, 111, 178, 0.25)', fontSize: '0.78rem',
                                    fontWeight: 600, textDecoration: 'none'
                                  }}
                                >
                                  <span>🌐 Live Demo</span>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                              )}
                              {proj.github_url && (
                                <a
                                  href={proj.github_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                                    padding: '0.4rem 0.8rem', borderRadius: '7px',
                                    background: '#f8fafc', color: '#0f172a',
                                    border: '1px solid var(--border)', fontSize: '0.78rem',
                                    fontWeight: 600, textDecoration: 'none'
                                  }}
                                >
                                  <span>💻 GitHub</span>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                              )}
                              {proj.presentation_url && (
                                <a
                                  href={proj.presentation_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                                    padding: '0.4rem 0.8rem', borderRadius: '7px',
                                    background: 'rgba(124, 58, 237, 0.08)', color: '#7c3aed',
                                    border: '1px solid rgba(124, 58, 237, 0.25)', fontSize: '0.78rem',
                                    fontWeight: 600, textDecoration: 'none'
                                  }}
                                >
                                  <span>📊 Slides</span>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                              )}
                              {proj.video_url && (
                                <a
                                  href={proj.video_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                                    padding: '0.4rem 0.8rem', borderRadius: '7px',
                                    background: 'rgba(220, 38, 38, 0.08)', color: '#dc2626',
                                    border: '1px solid rgba(220, 38, 38, 0.25)', fontSize: '0.78rem',
                                    fontWeight: 600, textDecoration: 'none'
                                  }}
                                >
                                  <span>▶ Video</span>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                              )}
                              <Btn
                                variant="outline"
                                onClick={() => setViewingStudentProject(proj)}
                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.78rem' }}
                              >
                                View Full Details
                              </Btn>

                              {/* Separate button for each project to view voters */}
                              <button
                                type="button"
                                onClick={() => handleOpenProjectVoters(proj)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '0.4rem 0.85rem',
                                  borderRadius: '7px',
                                  background: (proj.votes_count || 0) > 0 ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(234, 88, 12, 0.15))' : '#f8fafc',
                                  color: (proj.votes_count || 0) > 0 ? '#b45309' : '#475569',
                                  border: (proj.votes_count || 0) > 0 ? '1px solid rgba(245, 158, 11, 0.4)' : '1px solid var(--border)',
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                  transition: 'all 0.15s',
                                }}
                                title={`View list of voters who voted for ${proj.title}`}
                              >
                                <span>🗳️</span>
                                <span>Voters</span>
                                <span style={{
                                  background: (proj.votes_count || 0) > 0 ? '#f59e0b' : '#94a3b8',
                                  color: '#ffffff',
                                  fontSize: '0.68rem',
                                  fontWeight: 900,
                                  padding: '1px 6px',
                                  borderRadius: '10px'
                                }}>
                                  {proj.votes_count || 0}
                                </span>
                              </button>

                              {/* Send / Resend PIN Email */}
                              <button
                                type="button"
                                disabled={resendingEmailId === proj.id}
                                onClick={() => handleResendStudentEmail(proj.id, proj.email)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '0.4rem 0.85rem',
                                  borderRadius: '7px',
                                  background: proj.is_email_sent ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                                  color: proj.is_email_sent ? '#059669' : '#dc2626',
                                  border: proj.is_email_sent ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(239, 68, 68, 0.3)',
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  cursor: resendingEmailId === proj.id ? 'wait' : 'pointer',
                                  transition: 'all 0.15s',
                                }}
                                title={proj.is_email_sent ? `Click to resend confirmation email with PIN ${proj.security_pin || ''}` : 'Click to send confirmation PIN email to student'}
                              >
                                <span>✉️</span>
                                <span>{resendingEmailId === proj.id ? 'Sending...' : proj.is_email_sent ? 'Resend Mail' : 'Send Mail'}</span>
                              </button>
                            </div>

                            {/* Status Change Buttons */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
                              {!isApproved && (
                                <Btn
                                  variant="success"
                                  disabled={studentActionLoading === proj.id}
                                  onClick={() => handleUpdateStudentStatus(proj.id, 'APPROVED')}
                                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
                                >
                                  Approve
                                </Btn>
                              )}
                              {!isRejected && (
                                <Btn
                                  variant="danger"
                                  disabled={studentActionLoading === proj.id}
                                  onClick={() => handleUpdateStudentStatus(proj.id, 'REJECTED')}
                                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
                                >
                                  Reject
                                </Btn>
                              )}
                              {!isPending && (
                                <Btn
                                  variant="warning"
                                  disabled={studentActionLoading === proj.id}
                                  onClick={() => handleUpdateStudentStatus(proj.id, 'PENDING')}
                                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
                                >
                                  Pending
                                </Btn>
                              )}
                              {/* Top 10 Button */}
                              <button
                                type="button"
                                disabled={studentActionLoading === proj.id}
                                onClick={() => setStudentProjectToTop10(proj)}
                                style={{
                                  padding: '0.4rem 0.85rem',
                                  borderRadius: '8px',
                                  fontSize: '0.8rem',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                  transition: 'all 0.2s ease',
                                  border: proj.is_top_10 ? '1px solid #f59e0b' : '1px solid rgba(245, 158, 11, 0.4)',
                                  background: proj.is_top_10
                                    ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                                    : 'rgba(245, 158, 11, 0.12)',
                                  color: proj.is_top_10 ? '#ffffff' : '#d97706',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  boxShadow: proj.is_top_10 ? '0 2px 8px rgba(245, 158, 11, 0.35)' : 'none',
                                }}
                                onMouseEnter={e => {
                                  if (!proj.is_top_10) {
                                    e.currentTarget.style.background = 'rgba(245, 158, 11, 0.2)';
                                    e.currentTarget.style.borderColor = '#f59e0b';
                                  }
                                }}
                                onMouseLeave={e => {
                                  if (!proj.is_top_10) {
                                    e.currentTarget.style.background = 'rgba(245, 158, 11, 0.12)';
                                    e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.4)';
                                  }
                                }}
                                title={proj.is_top_10 ? 'Project is in Top 10 (Click to change)' : 'Click to feature in Top 10'}
                              >
                                <span>⭐</span>
                                <span>{proj.is_top_10 ? 'Top 10 ✓' : 'Top 10'}</span>
                              </button>
                              <button
                                onClick={() => setStudentProjectToDelete(proj)}
                                title="Delete submission"
                                style={{
                                  background: 'none', border: '1px solid var(--border)',
                                  borderRadius: '7px', color: 'var(--text-muted)',
                                  padding: '0.4rem 0.6rem', cursor: 'pointer', display: 'flex', alignItems: 'center',
                                  transition: 'color 0.2s, border-color 0.2s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.borderColor = '#ef4444'; }}
                                onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                              >
                                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          )}

          {/* ── SETTINGS ─────────────────────────────────────────────────────── */}
          {/* ANALYTICS */}
          {activeTab === 'analytics' && (
            <div style={{ maxWidth: '800px' }}>
              <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem', borderRadius: '16px' }}>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem' }}>Analytics</h3>
                <p style={{ color: 'var(--text-muted)' }}>Analytics dashboard coming soon...</p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div style={{ maxWidth: '600px' }}>
              <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem', borderRadius: '16px' }}>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '1.25rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  Admin Account
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', minWidth: '80px' }}>Email</span>
                    <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>{adminUser?.email}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', minWidth: '80px' }}>Role</span>
                    <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(52,211,153,0.1)', color: '#34d399', border: '1px solid rgba(52,211,153,0.3)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                      ADMIN
                    </span>
                  </div>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem', borderRadius: '16px' }}>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '1.25rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  Change Password
                </h3>
                {pwMessage.text && (
                  <div style={{
                    padding: '0.85rem 1.2rem', borderRadius: '10px', marginBottom: '1.25rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px',
                    background: pwMessage.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    color: pwMessage.type === 'success' ? '#10b981' : '#f87171',
                    border: `1px solid ${pwMessage.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
                  }}>
                    {pwMessage.type === 'success' ? (
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    ) : (
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    )}
                    {pwMessage.text}
                  </div>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ position: 'relative' }}>
                    <input type={showOldPw ? 'text' : 'password'} placeholder="Current password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="input-field" style={{ paddingRight: '3rem' }} />
                    <button type="button" onClick={() => setShowOldPw(!showOldPw)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {showOldPw ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                      )}
                    </button>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input type={showNewPw ? 'text' : 'password'} placeholder="New password (min 8 chars)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input-field" style={{ paddingRight: '3rem' }} />
                    <button type="button" onClick={() => setShowNewPw(!showNewPw)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {showNewPw ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                      )}
                    </button>
                  </div>
                  <input type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-field" />
                  <Btn onClick={async () => {
                    if (!oldPassword) { setPwMessage({ type: 'error', text: 'Current password is required' }); return; }
                    if (newPassword.length < 8) { setPwMessage({ type: 'error', text: 'Password must be at least 8 characters' }); return; }
                    if (newPassword !== confirmPassword) { setPwMessage({ type: 'error', text: 'Passwords do not match' }); return; }
                    setPwLoading(true); setPwMessage({ type: '', text: '' });

                    // Verify old password first
                    const { error: signInError } = await supabase.auth.signInWithPassword({
                      email: adminUser?.email,
                      password: oldPassword,
                    });

                    if (signInError) {
                      setPwMessage({ type: 'error', text: 'Incorrect current password.' });
                      setPwLoading(false);
                      return;
                    }

                    // If old password is correct, update to new password
                    const { error } = await supabase.auth.updateUser({ password: newPassword });
                    if (error) { setPwMessage({ type: 'error', text: error.message }); }
                    else { setPwMessage({ type: 'success', text: 'Password updated successfully!' }); setOldPassword(''); setNewPassword(''); setConfirmPassword(''); }
                    setPwLoading(false);
                  }} disabled={!oldPassword || !newPassword || !confirmPassword || pwLoading}>
                    {pwLoading ? (
                      <>Updating...</>
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                        Update Password
                      </>
                    )}
                  </Btn>
                </div>
              </div>

            </div>
          )}
        </main>
      </div>

      {/* DELETE EVENT MODAL */}
      {eventToDelete && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5,8,16,0.8)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', padding: '2.5rem', width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid var(--border)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(239,68,68,0.1)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', border: '1px solid rgba(239,68,68,0.3)' }}>
              <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
            <h3 style={{ color: '#0f172a', fontSize: '1.5rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>Delete Event</h3>
            <p style={{ color: '#475569', margin: '0 0 2rem 0', lineHeight: 1.5 }}>
              Are you sure you want to delete this event? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
              <Btn variant="outline" onClick={() => setEventToDelete(null)} style={{ flex: 1, padding: '0.75rem', fontSize: '1rem' }}>Cancel</Btn>
              <Btn variant="danger" onClick={confirmDeleteEvent} style={{ flex: 1, padding: '0.75rem', fontSize: '1rem', background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>Yes, Delete</Btn>
            </div>
          </div>
        </div>
      )}

      {editingStudentProject && (
        <dialog
          ref={openStudentEditor}
          aria-labelledby="student-edit-heading"
          className="light-theme"
          onCancel={event => {
            event.preventDefault();
            if (!savingStudentProject) setEditingStudentProject(null);
          }}
          style={{
            margin: 'auto', width: 'min(760px, calc(100% - 2rem))', maxHeight: '90vh',
            padding: '1.5rem', border: '1px solid var(--border)', borderRadius: '16px',
            background: '#fff', color: 'var(--text-primary)',
          }}
        >
          <h2 id="student-edit-heading" style={{ margin: '0 0 1rem' }}>Edit Registration</h2>
          <form onSubmit={handleSaveStudentProject} noValidate>
            <fieldset disabled={savingStudentProject} style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '1rem', margin: 0, padding: 0, border: 0,
            }}>
              {studentRegistrationFields.map(field => {
                const value = studentRegistrationValue(editingStudentProject, field);
                return (
                  <label key={field.key} style={{ display: 'grid', gap: '0.3rem' }}>
                    {field.label}
                    {field.multiline ? (
                      <textarea name={field.key} className="input-field" rows={3} defaultValue={value} />
                    ) : (
                      <input name={field.key} type={field.type || 'text'} className="input-field"
                        defaultValue={field.type === 'date' ? value.slice(0, 10) : value} />
                    )}
                  </label>
                );
              })}
            </fieldset>
            {studentEditError && <p role="alert" style={{ color: '#b91c1c' }}>{studentEditError}</p>}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
              <Btn variant="outline" disabled={savingStudentProject} onClick={() => setEditingStudentProject(null)}>Cancel</Btn>
              <Btn type="submit" disabled={savingStudentProject}>{savingStudentProject ? 'Saving…' : 'Save Changes'}</Btn>
            </div>
          </form>
        </dialog>
      )}

      {/* ── STUDENT PROJECT DETAIL MODAL ────────────────────────────────────── */}
      {viewingStudentProject && (
        <div
          className="light-theme"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem',
          }}
          onClick={() => setViewingStudentProject(null)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '720px',
              width: '100%',
              maxHeight: '90vh',
              border: '1px solid #e2e8f0',
              boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.35), 0 0 0 1px rgba(15, 23, 42, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header (Fixed at top) */}
            <div style={{
              padding: '1.25rem 1.75rem',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#ffffff',
              flexShrink: 0
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    background: '#eff6ff',
                    color: '#1d4ed8',
                    border: '1px solid #dbeafe',
                    padding: '2px 9px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.03em'
                  }}>
                    {viewingStudentProject.category || 'AI & ML'}
                  </span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '2px 9px',
                    borderRadius: '12px',
                    background: viewingStudentProject.status === 'APPROVED' ? '#dcfce7' : viewingStudentProject.status === 'REJECTED' ? '#fee2e2' : '#fef3c7',
                    color: viewingStudentProject.status === 'APPROVED' ? '#15803d' : viewingStudentProject.status === 'REJECTED' ? '#b91c1c' : '#b45309',
                    border: `1px solid ${viewingStudentProject.status === 'APPROVED' ? '#bbf7d0' : viewingStudentProject.status === 'REJECTED' ? '#fecaca' : '#fde68a'}`
                  }}>
                    ● {viewingStudentProject.status || 'PENDING'}
                  </span>
                  {viewingStudentProject.is_top_10 && (
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '2px 9px',
                      borderRadius: '12px',
                      background: '#fef3c7',
                      color: '#b45309',
                      border: '1px solid #fde68a'
                    }}>
                      ⭐ Top 10 Finalist ({viewingStudentProject.votes_count || 0} votes)
                    </span>
                  )}
                  {viewingStudentProject.is_email_sent ? (
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '2px 9px',
                      borderRadius: '12px',
                      background: '#dcfce7',
                      color: '#15803d',
                      border: '1px solid #bbf7d0',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      ✓ Mail Sent
                    </span>
                  ) : (
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '2px 9px',
                      borderRadius: '12px',
                      background: '#fee2e2',
                      color: '#b91c1c',
                      border: '1px solid #fecaca',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      ⚠️ Mail Not Sent
                    </span>
                  )}
                </div>
                <h2 style={{
                  margin: 0,
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2
                }}>
                  {viewingStudentProject.title}
                </h2>
              </div>
              <button
                onClick={() => setViewingStudentProject(null)}
                style={{
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  color: '#64748b',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#e2e8f0'; e.currentTarget.style.color = '#0f172a'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#64748b'; }}
              >
                ✕
              </button>
            </div>

            {/* Modal Body (Scrollable with crisp colors) */}
            <div className="custom-scrollbar" style={{
              padding: '1.5rem 1.75rem',
              overflowY: 'auto',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              background: '#fafafb'
            }}>
              {/* Tagline / Pitch */}
              {(viewingStudentProject.pitch || viewingStudentProject.tagline) && (
                <div style={{
                  padding: '1rem 1.25rem',
                  background: '#ffffff',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  borderLeftWidth: '4px',
                  borderLeftColor: '#1f6fb2',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                }}>
                  <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 800, letterSpacing: '0.06em', marginBottom: '4px' }}>
                    TAGLINE / ELEVATOR PITCH
                  </div>
                  <div style={{ fontSize: '0.98rem', fontStyle: 'italic', color: '#1e293b', fontWeight: 500, lineHeight: 1.5 }}>
                    "{viewingStudentProject.pitch || viewingStudentProject.tagline}"
                  </div>
                </div>
              )}

              {/* Student Metadata Card */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '1rem',
                background: '#ffffff',
                padding: '1.25rem',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }}>
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                    Lead Student Name
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginTop: '3px' }}>
                    {viewingStudentProject.lead_student}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                    College / University
                  </div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 600, color: '#0f172a', marginTop: '3px' }}>
                    {viewingStudentProject.institution}
                  </div>
                </div>

                {viewingStudentProject.email && (
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      Email Address
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#1f6fb2', marginTop: '3px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <a href={`mailto:${viewingStudentProject.email}`} style={{ color: '#1f6fb2', textDecoration: 'none' }}>
                        {viewingStudentProject.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleEditStudentEmail(viewingStudentProject)}
                        title="Edit email address"
                        style={{
                          background: '#f1f5f9',
                          border: '1px solid #cbd5e1',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.72rem',
                          padding: '1px 6px',
                          color: '#475569',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px'
                        }}
                      >
                        <span>✏️</span> Edit
                      </button>
                    </div>
                  </div>
                )}

                {viewingStudentProject.phone && (
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      Phone Number
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a', marginTop: '3px' }}>
                      <a href={`tel:${viewingStudentProject.phone}`} style={{ color: '#0f172a', textDecoration: 'none' }}>
                        {viewingStudentProject.phone}
                      </a>
                    </div>
                  </div>
                )}

                {(viewingStudentProject.city || viewingStudentProject.state) && (
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      City / District
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#4f46e5', marginTop: '3px' }}>
                      {viewingStudentProject.city || viewingStudentProject.state}
                    </div>
                  </div>
                )}

                {viewingStudentProject.dept && (
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      Department
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a', marginTop: '3px' }}>
                      {viewingStudentProject.dept}
                    </div>
                  </div>
                )}

                {viewingStudentProject.year && (
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      Year of Study
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a', marginTop: '3px' }}>
                      {viewingStudentProject.year}
                    </div>
                  </div>
                )}

                {viewingStudentProject.dob && (
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      Date of Birth (D.O.B)
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a', marginTop: '3px' }}>
                      {viewingStudentProject.dob}
                    </div>
                  </div>
                )}

                {Array.isArray(viewingStudentProject.team_members) && viewingStudentProject.team_members.length > 0 && (
                  <div style={{ gridColumn: '1 / -1' }}>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '4px' }}>
                      Additional Team Members
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {viewingStudentProject.team_members.map((member, mIdx) => (
                        <span key={mIdx} style={{
                          fontSize: '0.82rem',
                          background: '#f1f5f9',
                          color: '#1e293b',
                          padding: '3px 10px',
                          borderRadius: '6px',
                          fontWeight: 600,
                          border: '1px solid #e2e8f0'
                        }}>
                          {member}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                    Status
                  </div>
                  <div style={{
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    marginTop: '3px',
                    color: viewingStudentProject.status === 'APPROVED' ? '#15803d' : viewingStudentProject.status === 'REJECTED' ? '#b91c1c' : '#b45309'
                  }}>
                    {viewingStudentProject.status || 'PENDING'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                    Submitted On
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#334155', fontWeight: 600, marginTop: '3px' }}>
                    {viewingStudentProject.created_at ? new Date(viewingStudentProject.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : 'Recent'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                    Security PIN & Reg ID
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0e3869', marginTop: '3px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontFamily: 'monospace', background: '#edfbfc', padding: '1px 7px', borderRadius: '4px', border: '1px solid #cceef3' }}>
                      PIN: {viewingStudentProject.security_pin || '----'}
                    </span>
                    {viewingStudentProject.registration_id && (
                      <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
                        ({viewingStudentProject.registration_id})
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                    Email Dispatch
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '3px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {viewingStudentProject.is_email_sent ? (
                      <span style={{ color: '#15803d', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <span>Sent ✓</span>
                        {viewingStudentProject.email_sent_at && (
                          <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>
                            ({new Date(viewingStudentProject.email_sent_at).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })})
                          </span>
                        )}
                      </span>
                    ) : (
                      <span style={{ color: '#b91c1c' }}>⚠️ Not Sent (Pending)</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Project Problem & Solution Breakdown */}
              {(viewingStudentProject.problem_statement || viewingStudentProject.solution) && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {viewingStudentProject.problem_statement && (
                    <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#b91c1c', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '6px' }}>
                        🔴 Problem Statement
                      </div>
                      <div style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#1e293b', whiteSpace: 'pre-wrap' }}>
                        {viewingStudentProject.problem_statement}
                      </div>
                    </div>
                  )}

                  {viewingStudentProject.solution && (
                    <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#15803d', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '6px' }}>
                        🟢 Proposed Solution
                      </div>
                      <div style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#1e293b', whiteSpace: 'pre-wrap' }}>
                        {viewingStudentProject.solution}
                      </div>
                    </div>
                  )}

                  {viewingStudentProject.usp && (
                    <div style={{ background: '#fffbeb', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #fde68a' }}>
                      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#b45309', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '4px' }}>
                        ⚡ Unique Value Proposition (UVP)
                      </div>
                      <div style={{ fontSize: '0.92rem', color: '#78350f', fontWeight: 500 }}>
                        {viewingStudentProject.usp}
                      </div>
                    </div>
                  )}

                  {viewingStudentProject.outcome && (
                    <div style={{ background: '#f0fdf4', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
                      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#166534', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '4px' }}>
                        🎯 Expected Outcome & Impact
                      </div>
                      <div style={{ fontSize: '0.92rem', color: '#14532d', fontWeight: 500 }}>
                        {viewingStudentProject.outcome}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Description */}
              <div>
                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#475569', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '8px' }}>
                  Project Full Description
                </div>
                <div style={{
                  fontSize: '0.94rem',
                  lineHeight: 1.65,
                  color: '#1e293b',
                  background: '#ffffff',
                  padding: '1.25rem',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                  whiteSpace: 'pre-wrap'
                }}>
                  {viewingStudentProject.description}
                </div>
              </div>

              {/* Technical Summary */}
              {viewingStudentProject.technical_summary && (
                <div>
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#475569', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '8px' }}>
                    Technical Architecture / Summary
                  </div>
                  <div style={{
                    fontSize: '0.92rem',
                    lineHeight: 1.6,
                    color: '#0f172a',
                    background: '#ffffff',
                    padding: '1rem 1.25rem',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontFamily: 'monospace'
                  }}>
                    {viewingStudentProject.technical_summary}
                  </div>
                </div>
              )}

              {/* Tech Stack Tags */}
              {Array.isArray(viewingStudentProject.tags) && viewingStudentProject.tags.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#475569', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '8px' }}>
                    Tech Stack Tags
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {viewingStudentProject.tags.map((t, idx) => (
                      <span key={idx} style={{
                        fontSize: '0.8rem',
                        background: '#eff6ff',
                        color: '#1d4ed8',
                        padding: '4px 12px',
                        borderRadius: '8px',
                        fontWeight: 600,
                        border: '1px solid #dbeafe'
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Project External Links */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                {viewingStudentProject.demo_url && viewingStudentProject.demo_url !== viewingStudentProject.presentation_url && viewingStudentProject.demo_url !== viewingStudentProject.video_url && viewingStudentProject.demo_url !== viewingStudentProject.github_url && (
                  <a
                    href={viewingStudentProject.demo_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: '1 1 200px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '0.8rem 1.25rem',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)',
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      boxShadow: '0 4px 12px rgba(31, 111, 178, 0.25)',
                      transition: 'transform 0.15s, box-shadow 0.15s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <span>🌐 Live Prototype / Demo</span>
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                )}

                {viewingStudentProject.video_url && (
                  <a
                    href={viewingStudentProject.video_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: '1 1 180px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '0.8rem 1.25rem',
                      borderRadius: '10px',
                      background: '#dc2626',
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      boxShadow: '0 4px 12px rgba(220, 38, 38, 0.25)',
                      transition: 'transform 0.15s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <span>▶ Video Walkthrough</span>
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                )}

                {viewingStudentProject.presentation_url && (
                  <a
                    href={viewingStudentProject.presentation_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: '1 1 180px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '0.8rem 1.25rem',
                      borderRadius: '10px',
                      background: '#7c3aed',
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      boxShadow: '0 4px 12px rgba(124, 58, 237, 0.25)',
                      transition: 'transform 0.15s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <span>📊 Presentation Slides</span>
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                )}

                {viewingStudentProject.github_url && (
                  <a
                    href={viewingStudentProject.github_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: '1 1 180px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '0.8rem 1.25rem',
                      borderRadius: '10px',
                      background: '#0f172a',
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      border: '1px solid #1e293b',
                      transition: 'transform 0.15s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <span>💻 GitHub Repository</span>
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                )}
              </div>
            </div>

            {/* Modal Footer with Actions (Sticky Bottom, Never Cut Off) */}
            <div style={{
              padding: '1.1rem 1.75rem',
              borderTop: '1px solid #e2e8f0',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              flexShrink: 0
            }}>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  style={{
                    background: '#10b981',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.6rem 1.2rem',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: studentActionLoading === viewingStudentProject.id ? 'wait' : 'pointer',
                    opacity: viewingStudentProject.status === 'APPROVED' ? 0.6 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 2px 6px rgba(16, 185, 129, 0.25)',
                    transition: 'all 0.15s'
                  }}
                  disabled={studentActionLoading === viewingStudentProject.id || viewingStudentProject.status === 'APPROVED'}
                  onClick={() => handleUpdateStudentStatus(viewingStudentProject.id, 'APPROVED')}
                >
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Approve Submission
                </button>

                <button
                  type="button"
                  style={{
                    background: '#ef4444',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.6rem 1.2rem',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: studentActionLoading === viewingStudentProject.id ? 'wait' : 'pointer',
                    opacity: viewingStudentProject.status === 'REJECTED' ? 0.6 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 2px 6px rgba(239, 68, 68, 0.25)',
                    transition: 'all 0.15s'
                  }}
                  disabled={studentActionLoading === viewingStudentProject.id || viewingStudentProject.status === 'REJECTED'}
                  onClick={() => handleUpdateStudentStatus(viewingStudentProject.id, 'REJECTED')}
                >
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  Reject Submission
                </button>

                <button
                  type="button"
                  style={{
                    background: '#f8fafc',
                    color: '#d97706',
                    border: '1px solid #fde68a',
                    borderRadius: '8px',
                    padding: '0.6rem 1.1rem',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: studentActionLoading === viewingStudentProject.id ? 'wait' : 'pointer',
                    opacity: viewingStudentProject.status === 'PENDING' ? 0.6 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                  disabled={studentActionLoading === viewingStudentProject.id || viewingStudentProject.status === 'PENDING'}
                  onClick={() => handleUpdateStudentStatus(viewingStudentProject.id, 'PENDING')}
                >
                  ⏳ Set Pending
                </button>
                <button
                  type="button"
                  style={{
                    background: viewingStudentProject.is_top_10 ? 'linear-gradient(135deg, #f59e0b, #d97706)' : '#ffffff',
                    color: viewingStudentProject.is_top_10 ? '#ffffff' : '#b45309',
                    border: '1px solid #f59e0b',
                    borderRadius: '8px',
                    padding: '0.6rem 1.1rem',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: studentActionLoading === viewingStudentProject.id ? 'wait' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: viewingStudentProject.is_top_10 ? '0 2px 6px rgba(245, 158, 11, 0.3)' : 'none'
                  }}
                  disabled={studentActionLoading === viewingStudentProject.id}
                  onClick={() => handleToggleTop10(viewingStudentProject)}
                >
                  <span>⭐</span>
                  {viewingStudentProject.is_top_10 ? 'In Top 10 (Remove)' : 'Mark as Top 10'}
                </button>

                <button
                  type="button"
                  style={{
                    background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(234, 88, 12, 0.15))',
                    color: '#b45309',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    borderRadius: '8px',
                    padding: '0.6rem 1.1rem',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                  onClick={() => handleOpenProjectVoters(viewingStudentProject)}
                >
                  <span>🗳️</span>
                  <span>View Voters ({viewingStudentProject.votes_count || 0})</span>
                </button>

                <button
                  type="button"
                  style={{
                    background: viewingStudentProject.is_email_sent ? 'rgba(16, 185, 129, 0.12)' : 'linear-gradient(135deg, #0284c7, #0ea5e9)',
                    color: viewingStudentProject.is_email_sent ? '#059669' : '#ffffff',
                    border: viewingStudentProject.is_email_sent ? '1px solid rgba(16, 185, 129, 0.4)' : 'none',
                    borderRadius: '8px',
                    padding: '0.6rem 1.1rem',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: resendingEmailId === viewingStudentProject.id ? 'wait' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: viewingStudentProject.is_email_sent ? 'none' : '0 2px 6px rgba(2, 132, 199, 0.3)',
                    transition: 'all 0.15s'
                  }}
                  disabled={resendingEmailId === viewingStudentProject.id}
                  onClick={() => handleResendStudentEmail(viewingStudentProject.id, viewingStudentProject.email)}
                >
                  <span>✉️</span>
                  <span>{resendingEmailId === viewingStudentProject.id ? 'Sending...' : viewingStudentProject.is_email_sent ? 'Resend PIN Mail' : 'Send PIN Mail'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setViewingStudentProject(null)}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '0.6rem 1.25rem',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  color: '#475569',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#e2e8f0'; e.currentTarget.style.color = '#0f172a'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.color = '#475569'; }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── DELETE CONFIRMATION MODAL ─────────────────────────────────────── */}
      {studentProjectToDelete && (
        <div
          className="light-theme"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem',
          }}
          onClick={() => setStudentProjectToDelete(null)}
        >
          <div
            style={{
              background: '#ffffff', borderRadius: '16px', maxWidth: '440px', width: '100%',
              border: '1px solid #e2e8f0', padding: '1.75rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)',
              display: 'flex', flexDirection: 'column', gap: '1rem'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </div>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                Delete Student Submission?
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.5 }}>
                Are you sure you want to delete <strong style={{ color: '#0f172a' }}>"{studentProjectToDelete.title}"</strong> submitted by <strong style={{ color: '#0f172a' }}>{studentProjectToDelete.lead_student}</strong>? This action cannot be undone.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <Btn variant="outline" onClick={() => setStudentProjectToDelete(null)}>Cancel</Btn>
              <Btn
                variant="danger"
                disabled={studentActionLoading === studentProjectToDelete.id}
                onClick={() => handleDeleteStudentProject(studentProjectToDelete.id)}
              >
                {studentActionLoading === studentProjectToDelete.id ? 'Deleting...' : 'Yes, Delete'}
              </Btn>
            </div>
          </div>
        </div>
      )}

      {/* ── TOP 10 CONFIRMATION MODAL ─────────────────────────────────────── */}
      {studentProjectToTop10 && (
        <div
          className="light-theme"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1050, padding: '1rem',
          }}
          onClick={() => !studentActionLoading && setStudentProjectToTop10(null)}
        >
          <div
            style={{
              background: '#ffffff', borderRadius: '20px', maxWidth: '480px', width: '100%',
              border: '1px solid #e2e8f0', padding: '1.85rem', boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.35)',
              display: 'flex', flexDirection: 'column', gap: '1.25rem'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '52px', height: '52px', borderRadius: '16px',
                background: studentProjectToTop10.is_top_10 ? 'rgba(239, 68, 68, 0.12)' : 'rgba(245, 158, 11, 0.15)',
                color: studentProjectToTop10.is_top_10 ? '#ef4444' : '#d97706',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.75rem', flexShrink: 0
              }}>
                {studentProjectToTop10.is_top_10 ? '⚠️' : '🏆'}
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                  {studentProjectToTop10.is_top_10 ? 'Remove from Top 10?' : 'Add to Top 10 Finalists?'}
                </h3>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1f6fb2', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Public Choice Awards 2026
                </span>
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '1rem 1.15rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.05rem', marginBottom: '4px' }}>
                {studentProjectToTop10.title}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                👤 <strong>{studentProjectToTop10.lead_student}</strong> • 🏛️ {studentProjectToTop10.institution}
              </div>
              {studentProjectToTop10.votes_count > 0 && (
                <div style={{ fontSize: '0.82rem', color: '#d97706', fontWeight: 700, marginTop: '6px' }}>
                  🗳️ Current Votes: {studentProjectToTop10.votes_count}
                </div>
              )}
            </div>

            <p style={{ margin: 0, fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
              {studentProjectToTop10.is_top_10
                ? 'Are you sure you want to remove this project from the official Top 10 showcase? It will no longer be visible on the public voting page.'
                : 'Are you sure you want to feature this project in the Top 10? It will be published immediately on the public voting page at /top-10 for the community to vote on!'}
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <button
                type="button"
                disabled={studentActionLoading === studentProjectToTop10.id}
                onClick={() => setStudentProjectToTop10(null)}
                style={{
                  padding: '0.6rem 1.25rem',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: '#f1f5f9',
                  color: '#475569',
                  border: '1px solid #cbd5e1',
                  transition: 'all 0.15s'
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={studentActionLoading === studentProjectToTop10.id}
                onClick={handleConfirmToggleTop10}
                style={{
                  padding: '0.6rem 1.4rem',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  cursor: studentActionLoading === studentProjectToTop10.id ? 'wait' : 'pointer',
                  background: studentProjectToTop10.is_top_10
                    ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                    : 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#ffffff',
                  border: 'none',
                  boxShadow: studentProjectToTop10.is_top_10
                    ? '0 4px 12px rgba(239, 68, 68, 0.3)'
                    : '0 4px 12px rgba(245, 158, 11, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {studentActionLoading === studentProjectToTop10.id ? (
                  <span>Saving...</span>
                ) : studentProjectToTop10.is_top_10 ? (
                  <span>OK, Remove</span>
                ) : (
                  <span>OK, Add to Top 10 ⭐</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── COUNTDOWN DEADLINE CONFIGURATION MODAL ───────────────────────── */}
      {showDeadlineModal && (
        <div
          className="light-theme"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem',
          }}
          onClick={() => setShowDeadlineModal(false)}
        >
          <div
            style={{
              background: '#ffffff', borderRadius: '20px', maxWidth: '480px', width: '100%',
              border: '1px solid #e2e8f0', padding: '1.75rem', boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.35)',
              display: 'flex', flexDirection: 'column', gap: '1.25rem'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.15), rgba(46, 196, 182, 0.2))',
                color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', border: '1px solid rgba(14, 165, 233, 0.3)'
              }}>
                ⏱️
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
                  Set Countdown Deadline
                </h3>
                <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                  Configure the target deadline running on the student portal countdown clock.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowDeadlineModal(false)}
                style={{
                  background: 'none', border: 'none', color: '#94a3b8', fontSize: '1.25rem',
                  cursor: 'pointer', padding: '4px', borderRadius: '6px'
                }}
              >
                ✕
              </button>
            </div>

            {/* Current Active Date Banner */}
            <div style={{
              background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px',
              padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
                  Currently Running Deadline
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>
                  {(() => {
                    try {
                      const d = new Date(countdownDeadline);
                      if (isNaN(d.getTime())) return 'Nov 21, 2026, 11:59 PM';
                      return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
                    } catch {
                      return 'Nov 21, 2026, 11:59 PM';
                    }
                  })()}
                </div>
              </div>
              <span style={{
                background: '#dcfce7', color: '#15803d', border: '1px solid #bbf7d0',
                padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800
              }}>
                ● LIVE
              </span>
            </div>

            {/* Date Time Picker Input */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                📅 Choose New Deadline Date & Time:
              </label>
              <input
                type="datetime-local"
                value={deadlineInput}
                onChange={e => setDeadlineInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: '#0f172a',
                  background: '#ffffff',
                  outline: 'none',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* Quick Preset Buttons */}
            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
                ⚡ Quick Presets:
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {[
                  { label: '+3 Days', days: 3 },
                  { label: '+7 Days (1 Wk)', days: 7 },
                  { label: '+14 Days (2 Wks)', days: 14 },
                  { label: '+30 Days (1 Mo)', days: 30 },
                ].map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      const d = new Date();
                      d.setDate(d.getDate() + p.days);
                      d.setHours(23, 59, 0, 0);
                      const pad = (n) => String(n).padStart(2, '0');
                      const localIso = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
                      setDeadlineInput(localIso);
                    }}
                    style={{
                      padding: '0.35rem 0.7rem',
                      borderRadius: '6px',
                      background: '#f1f5f9',
                      border: '1px solid #e2e8f0',
                      color: '#475569',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#e2e8f0'; e.currentTarget.style.color = '#0f172a'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#475569'; }}
                  >
                    {p.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setDeadlineInput('2026-11-21T23:59')}
                  style={{
                    padding: '0.35rem 0.7rem',
                    borderRadius: '6px',
                    background: 'rgba(31, 111, 178, 0.08)',
                    border: '1px solid rgba(31, 111, 178, 0.25)',
                    color: '#1f6fb2',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  Nov 21, 2026 (Original)
                </button>
              </div>
            </div>

            {/* Modal Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
              <button
                type="button"
                onClick={() => setShowDeadlineModal(false)}
                style={{
                  padding: '0.65rem 1.25rem',
                  borderRadius: '10px',
                  background: '#f1f5f9',
                  color: '#475569',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={savingDeadline || !deadlineInput}
                onClick={() => handleSaveCountdownDeadline(deadlineInput)}
                style={{
                  padding: '0.65rem 1.5rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #0284c7, #0ea5e9)',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  cursor: savingDeadline ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                  opacity: savingDeadline ? 0.7 : 1,
                }}
              >
                {savingDeadline ? (
                  <>
                    <div style={{ width: '14px', height: '14px', border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                    <span>Saving Date...</span>
                  </>
                ) : (
                  <>
                    <span>💾 Save & Update Live Countdown</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── PROJECT VOTERS AUDIT MODAL ────────────────────────────────────── */}
      {viewingVotersProject && (
        <div
          className="light-theme"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem',
          }}
          onClick={() => setViewingVotersProject(null)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '780px',
              width: '100%',
              maxHeight: '90vh',
              border: '1px solid #e2e8f0',
              boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              padding: '1.25rem 1.75rem',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              background: '#ffffff',
              flexShrink: 0
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(234, 88, 12, 0.15))',
                  color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', border: '1px solid rgba(245, 158, 11, 0.3)'
                }}>
                  🗳️
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: '#0f172a' }}>
                      {viewingVotersProject.title}
                    </h3>
                    <span style={{
                      background: 'rgba(245, 158, 11, 0.12)',
                      color: '#b45309',
                      border: '1px solid rgba(245, 158, 11, 0.35)',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '0.72rem',
                      fontWeight: 800
                    }}>
                      {projectVotersList.length} Total Votes
                    </span>
                  </div>
                  <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                    👤 {viewingVotersProject.lead_student} • 🏛️ {viewingVotersProject.institution}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {projectVotersList.length > 0 && (
                  <button
                    type="button"
                    onClick={handleExportVotersCSV}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '8px',
                      background: '#f8fafc',
                      color: '#0f172a',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                    title="Export voters list as CSV"
                  >
                    <span>📥 Export CSV</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setViewingVotersProject(null)}
                  style={{
                    background: '#f1f5f9', border: 'none', color: '#64748b',
                    width: '32px', height: '32px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', fontSize: '1rem', fontWeight: 700
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Filter / Search Bar inside Voters Modal */}
            <div style={{
              padding: '0.85rem 1.75rem',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexShrink: 0
            }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: '360px' }}>
                <input
                  type="text"
                  placeholder="Search voter by name or email..."
                  value={voterSearchQuery}
                  onChange={e => setVoterSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.45rem 0.85rem 0.45rem 2rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.82rem',
                    color: '#0f172a',
                    background: '#ffffff',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                <span style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.8rem', color: '#94a3b8' }}>
                  🔍
                </span>
                {voterSearchQuery && (
                  <button
                    onClick={() => setVoterSearchQuery('')}
                    style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.75rem' }}
                  >
                    ✕
                  </button>
                )}
              </div>

              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
                Showing {
                  projectVotersList.filter(v => {
                    if (!voterSearchQuery.trim()) return true;
                    const q = voterSearchQuery.toLowerCase();
                    return v.voter_name?.toLowerCase().includes(q) || v.voter_email?.toLowerCase().includes(q);
                  }).length
                } of {projectVotersList.length} votes
              </div>
            </div>

            {/* Voters List Body */}
            <div style={{ padding: '1.25rem 1.75rem', overflowY: 'auto', flex: 1 }}>
              {loadingVoters ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: '#64748b' }}>
                  <div style={{ width: '28px', height: '28px', border: '3px solid #0284c7', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
                  <p style={{ fontSize: '0.88rem', margin: 0 }}>Loading verified voters...</p>
                </div>
              ) : (() => {
                const filteredVoters = projectVotersList.filter(v => {
                  if (!voterSearchQuery.trim()) return true;
                  const q = voterSearchQuery.toLowerCase();
                  return v.voter_name?.toLowerCase().includes(q) || v.voter_email?.toLowerCase().includes(q);
                });

                if (filteredVoters.length === 0) {
                  return (
                    <div style={{ textAlign: 'center', padding: '3.5rem 1.5rem', background: '#f8fafc', borderRadius: '16px', border: '1px dashed #cbd5e1' }}>
                      <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📭</div>
                      <h4 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 700, color: '#334155' }}>
                        {projectVotersList.length === 0 ? 'No Public Votes Yet' : 'No Matching Voters Found'}
                      </h4>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b', maxWidth: '360px', marginLeft: 'auto', marginRight: 'auto' }}>
                        {projectVotersList.length === 0
                          ? 'When someone votes, their name, submitted email address, and voting time will appear here.'
                          : 'Try clearing your search query to see all voters.'}
                      </p>
                    </div>
                  );
                }

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {filteredVoters.map((voter, vIdx) => (
                      <div
                        key={voter.id || vIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.75rem',
                          padding: '0.85rem 1rem',
                          background: '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
                          transition: 'all 0.15s'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '220px' }}>
                          <div style={{
                            width: '32px', height: '32px', borderRadius: '50%',
                            background: 'linear-gradient(135deg, #0284c7, #2ec4b6)',
                            color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.78rem', fontWeight: 800, flexShrink: 0
                          }}>
                            {voter.voter_name ? voter.voter_name.charAt(0).toUpperCase() : 'V'}
                          </div>
                          <div>
                            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                              {voter.voter_name || 'Anonymous Voter'}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: '#1f6fb2', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '1px' }}>
                              <span>✉️</span>
                              <a href={`mailto:${voter.voter_email}`} style={{ color: '#1f6fb2', textDecoration: 'none' }}>
                                {voter.voter_email}
                              </a>
                            </div>
                            {voter.project_title && !viewingVotersProject.id && (
                              <div style={{ fontSize: '0.72rem', color: '#b45309', fontWeight: 700, marginTop: '2px' }}>
                                🏆 Voted for: <strong>{voter.project_title}</strong>
                              </div>
                            )}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                          {voter.ip_address && (
                            <div style={{
                              fontSize: '0.72rem', color: '#64748b', background: '#f1f5f9',
                              padding: '2px 8px', borderRadius: '6px', fontFamily: 'monospace'
                            }}>
                              🌐 {voter.ip_address}
                            </div>
                          )}

                          <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <span>🕒</span>
                            <span>
                              {voter.created_at ? new Date(voter.created_at).toLocaleString('en-IN', {
                                day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                              }) : 'Just now'}
                            </span>
                          </div>

                          <button
                            type="button"
                            disabled={deletingVoteId === voter.id}
                            onClick={() => setVoteToDelete(voter)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#ef4444',
                              cursor: deletingVoteId === voter.id ? 'wait' : 'pointer',
                              padding: '4px 6px',
                              borderRadius: '6px',
                              fontSize: '0.8rem',
                              opacity: deletingVoteId === voter.id ? 0.5 : 1
                            }}
                            title="Delete this vote"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Modal Footer */}
            <div style={{
              padding: '1rem 1.75rem',
              borderTop: '1px solid #e2e8f0',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0
            }}>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                🔒 One vote per email across all projects.
              </div>

              <button
                type="button"
                onClick={() => setViewingVotersProject(null)}
                style={{
                  padding: '0.55rem 1.25rem',
                  borderRadius: '10px',
                  background: '#f1f5f9',
                  color: '#475569',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── REMOVE VOTE CONFIRMATION MODAL (CENTERED POPUP) ────────────────── */}
      {voteToDelete && (
        <div
          className="light-theme"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(15, 23, 42, 0.72)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10005,
            padding: '1.25rem',
            animation: 'fadeIn 0.15s ease-out'
          }}
          onClick={() => {
            if (!deletingVoteId) setVoteToDelete(null);
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '450px',
              width: '100%',
              border: '1px solid #e2e8f0',
              padding: '1.75rem',
              boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(239, 68, 68, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              textAlign: 'center'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Warning Icon Badge */}
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(239, 68, 68, 0.12)',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              fontSize: '1.5rem',
              border: '2px solid rgba(239, 68, 68, 0.2)'
            }}>
              🗑️
            </div>

            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                Remove This Vote?
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748b', lineHeight: 1.5 }}>
                Are you sure you want to delete this vote from the public ledger?
              </p>

              {/* Voter detail chip */}
              <div style={{
                marginTop: '12px',
                padding: '12px 14px',
                background: '#f8fafc',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                textAlign: 'left',
                fontSize: '0.82rem',
                color: '#334155',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#64748b', minWidth: '55px' }}>👤 Voter:</span>
                  <strong style={{ color: '#0f172a' }}>{voteToDelete.voter_name || 'Anonymous Voter'}</strong>
                </div>
                {voteToDelete.voter_email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: '#64748b', minWidth: '55px' }}>✉️ Email:</span>
                    <span style={{ fontFamily: 'monospace', color: '#0284c7', wordBreak: 'break-all' }}>{voteToDelete.voter_email}</span>
                  </div>
                )}
                {voteToDelete.ip_address && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: '#64748b', minWidth: '55px' }}>🌐 IP:</span>
                    <span style={{ fontFamily: 'monospace', color: '#64748b' }}>{voteToDelete.ip_address}</span>
                  </div>
                )}
              </div>

              <p style={{ margin: '10px 0 0', fontSize: '0.78rem', color: '#dc2626', fontWeight: 600 }}>
                ⚠️ The project's public score will decrease immediately and the action cannot be undone.
              </p>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '0.25rem' }}>
              <button
                type="button"
                disabled={!!deletingVoteId}
                onClick={() => setVoteToDelete(null)}
                style={{
                  flex: 1,
                  padding: '0.65rem 1.25rem',
                  borderRadius: '10px',
                  background: '#f1f5f9',
                  color: '#475569',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!!deletingVoteId}
                onClick={handleConfirmDeleteVote}
                style={{
                  flex: 1,
                  padding: '0.65rem 1.25rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: deletingVoteId ? 'wait' : 'pointer',
                  boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                {deletingVoteId ? (
                  <>
                    <span style={{ width: '14px', height: '14px', border: '2px solid #ffffff', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                    Removing...
                  </>
                ) : (
                  'Yes, Remove Vote'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── BAN USER CONFIRMATION MODAL ─────────────────────────────────────── */}
      {userToBan && (
        <div
          className="light-theme"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem',
          }}
          onClick={() => setUserToBan(null)}
        >
          <div
            style={{
              background: '#ffffff', borderRadius: '16px', maxWidth: '460px', width: '100%',
              border: '1px solid #e2e8f0', padding: '1.75rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)',
              display: 'flex', flexDirection: 'column', gap: '1rem'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
            </div>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                Ban {userToBan.full_name || userToBan.username}?
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.5 }}>
                Banning this user will immediately:
              </p>
              <ul style={{ margin: '8px 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', color: '#dc2626', lineHeight: 1.6 }}>
                <li>Prevent them from contributing any resources or student projects</li>
                <li>Block them from viewing other members' contributions</li>
                <li>Hide all their existing contributions from the public site</li>
              </ul>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <Btn variant="outline" onClick={() => setUserToBan(null)}>Cancel</Btn>
              <Btn
                variant="danger"
                disabled={!!actionLoading}
                onClick={async () => {
                  const targetId = userToBan.id;
                  setUserToBan(null);
                  await handleUserAction(targetId, 'ban');
                }}
              >
                {actionLoading ? 'Banning...' : 'Yes, Ban User'}
              </Btn>
            </div>
          </div>
        </div>
      )}

      {/* ── UNBAN USER CONFIRMATION MODAL ───────────────────────────────────── */}
      {userToUnban && (
        <div
          className="light-theme"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem',
          }}
          onClick={() => setUserToUnban(null)}
        >
          <div
            style={{
              background: '#ffffff', borderRadius: '16px', maxWidth: '460px', width: '100%',
              border: '1px solid #e2e8f0', padding: '1.75rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)',
              display: 'flex', flexDirection: 'column', gap: '1rem'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                Unban {userToUnban.full_name || userToUnban.username}?
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.5 }}>
                This will restore their ability to contribute and view community resources, and unhide their approved resources.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <Btn variant="outline" onClick={() => setUserToUnban(null)}>Cancel</Btn>
              <Btn
                variant="success"
                disabled={!!actionLoading}
                onClick={async () => {
                  const targetId = userToUnban.id;
                  setUserToUnban(null);
                  await handleUserAction(targetId, 'unban');
                }}
              >
                {actionLoading ? 'Unbanning...' : 'Confirm Unban'}
              </Btn>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast.show && (
        <div style={{
          position: 'fixed', top: '2rem', right: '2rem', zIndex: 9999,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(16px)',
          color: '#0f172a',
          padding: '1rem 1.25rem',
          borderRadius: '12px',
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0,0,0,0.05)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          fontWeight: 600,
          fontSize: '0.95rem',
          animation: 'toastSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          overflow: 'hidden'
        }}>
          {/* Accent Line on the left */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: toast.type === 'error' ? '#ef4444' : '#10b981' }}></div>

          {/* Icon in a glowing circle */}
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
            background: toast.type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
            color: toast.type === 'error' ? '#ef4444' : '#10b981',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: toast.type === 'error' ? '0 0 12px rgba(239,68,68,0.3)' : '0 0 12px rgba(16,185,129,0.3)'
          }}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              {toast.type === 'error' ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
              )}
            </svg>
          </div>

          <div style={{ paddingRight: '0.5rem', letterSpacing: '-0.2px' }}>
            {toast.message}
          </div>

          <style>{`
            @keyframes toastSlideIn {
              from { transform: translateX(100%) scale(0.9); opacity: 0; }
              to { transform: translateX(0) scale(1); opacity: 1; }
            }
          `}</style>
        </div>
      )}
    </>
  );
}

// ── Countdown Timer Component ───────────────────────────────────────────────────
function CountdownTimer({ targetDate, onExpire }) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference > 0) {
      return {
        expired: false,
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return { expired: true };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [expiredTriggered, setExpiredTriggered] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const tl = calculateTimeLeft();
      setTimeLeft(tl);
      if (tl.expired && !expiredTriggered) {
        setExpiredTriggered(true);
        if (onExpire) onExpire();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate, expiredTriggered, onExpire]);

  if (timeLeft.expired) {
    return <p style={{ color: '#fbbf24', fontSize: '0.75rem', margin: '6px 0 0', fontWeight: 600 }}>⏳ Starting soon / In progress...</p>;
  }

  const format = (num) => String(num).padStart(2, '0');

  const Box = ({ value, label }) => (
    <div style={{
      background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
      border: '1px solid #8b5cf6',
      borderRadius: '8px',
      padding: '0.75rem 0.6rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '60px',
      minHeight: '60px',
      boxSizing: 'border-box',
      boxShadow: '0 4px 10px -2px rgba(124,58,237,0.4)'
    }}>
      <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>{format(value)}</span>
      <span style={{ fontSize: '0.55rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)', letterSpacing: '1px', marginTop: '4px', fontWeight: 600, whiteSpace: 'nowrap' }}>{label}</span>
    </div>
  );

  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
      {timeLeft.days !== undefined && (
        <>
          <Box value={timeLeft.days} label="Days" />
          <Box value={timeLeft.hours} label="Hours" />
          <Box value={timeLeft.minutes} label="Mins" />
          <Box value={timeLeft.seconds} label="Secs" />
        </>
      )}
    </div>
  );
}

// ── Shared Event Row Component ────────────────────────────────────────────────
function EventRow({ m, onEdit, onDelete, onOutcome, onRefresh, isPast, onViewOutcome }) {
  const dateObj = new Date(m.date);
  let dateStr = dateObj.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  let timeStr = '';
  if (m.start_time || m.end_time) {
    const formatTime = (timeStr) => {
      if (!timeStr) return '';
      if (timeStr.toLowerCase().includes('am') || timeStr.toLowerCase().includes('pm')) return timeStr;
      const [h, min] = timeStr.split(':');
      let hours = parseInt(h, 10);
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      return `${hours}:${min} ${ampm}`;
    };
    const start = formatTime(m.start_time);
    const end = formatTime(m.end_time);
    if (start && end) {
      timeStr = `${start} to ${end}`;
    } else if (start) {
      timeStr = start;
    }
  } else {
    timeStr = dateObj.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  }

  if (!timeStr.includes('to') && !timeStr.includes('-')) {
    const timeMatch = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (timeMatch) {
      let h = parseInt(timeMatch[1], 10);
      const min = timeMatch[2];
      const ampm = timeMatch[3].toUpperCase();
      let hoursToAdd = (h === 10 && ampm === 'AM') ? 4 : 2;
      if (m.duration && typeof m.duration === 'string') {
        const dMatch = m.duration.match(/(\d+)/);
        if (dMatch) hoursToAdd = parseInt(dMatch[1], 10);
      }
      let h24 = ampm === 'PM' && h !== 12 ? h + 12 : (ampm === 'AM' && h === 12 ? 0 : h);
      let endH24 = h24 + hoursToAdd;
      let endAmpm = endH24 >= 12 && endH24 < 24 ? 'PM' : 'AM';
      let endH12 = endH24 % 12 || 12;
      timeStr = `${h}:${min} ${ampm.toLowerCase()} to ${endH12}:${min} ${endAmpm.toLowerCase()}`;
    }
  }

  dateStr = `${dateStr}, ${timeStr}`;
  const monthStr = dateObj.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const dayStr = dateObj.getDate();
  const isCompleted = m.status === 'COMPLETED';
  const coverPhoto = m.cover_image ? m.cover_image.split(',')[0].trim() : null;

  return (
    <div
      className="glass-card event-row-card"
      style={{
        background: '#ffffff',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        display: 'flex',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
        color: 'var(--text-primary)',
        minHeight: '260px',
        fontFamily: 'var(--font-sans, sans-serif)',
        marginBottom: '1rem'
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'; }}
    >
      {/* Left side: Image */}
      <div className="event-row-img-container" style={{ position: 'relative', width: '280px', flexShrink: 0, background: '#f8fafc', display: 'flex', justifyContent: 'center' }}>
        {coverPhoto ? (
          <img src={coverPhoto} alt={m.title} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem 0' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.4 }}>
            <span style={{ fontSize: '3rem' }}>🖼️</span>
          </div>
        )}
      </div>

      {/* Right side: Content */}
      <div style={{ flex: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        {/* Status Badge */}
        <div style={{ alignSelf: 'flex-start', background: 'var(--bg-secondary, #f1f5f9)', border: '1px solid rgba(31, 111, 178, 0.2)', borderRadius: '20px', padding: '0.35rem 0.85rem', fontSize: '0.75rem', fontWeight: 800, marginBottom: '1.25rem', letterSpacing: '0.3px', boxShadow: '0 2px 4px rgba(31, 111, 178, 0.05)' }}>
          <span style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isCompleted ? 'Completed' : (isPast ? 'Past' : 'Upcoming')}
          </span>
        </div>

        {/* Title */}
        <h3 style={{ color: 'var(--text-primary, #0f172a)', fontSize: '1.4rem', fontWeight: 700, margin: '0 0 1rem 0', lineHeight: 1.3 }}>
          {m.title}
        </h3>

        {/* Description */}
        <p style={{ color: 'var(--text-muted, #64748b)', fontSize: '1rem', lineHeight: 1.6, margin: '0 0 1.5rem 0', flex: 1 }}>
          {m.description ? (m.description.length > 200 ? m.description.substring(0, 200) + '...' : m.description) : 'No description available for this event.'}
        </p>

        {/* Bottom Section */}
        <div style={{ marginTop: 'auto' }}>
          <div style={{ height: '1px', background: 'var(--border, rgba(0,0,0,0.08))', marginBottom: '1.25rem' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: 'var(--text-muted, #64748b)', fontSize: '0.9rem', fontWeight: 500, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                {dateStr}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                {m.venue}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginLeft: 'auto' }}>
              <Btn variant="outline" onClick={() => onEdit(m)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)', color: 'white', border: 'none', boxShadow: '0 2px 4px rgba(31, 111, 178, 0.2)' }}>Edit</Btn>
              {!isCompleted && <Btn variant="success" onClick={() => onOutcome(m)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Add Outcome</Btn>}
              {isCompleted && <Btn variant="outline" onClick={() => onOutcome(m)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', background: '#005b9f', color: 'white', border: 'none', boxShadow: '0 2px 4px rgba(0, 91, 159, 0.2)' }}>Edit Outcome</Btn>}
              <Btn variant="danger" onClick={() => onDelete(m.id)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Delete</Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
