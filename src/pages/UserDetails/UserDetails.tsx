import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSelectedUser } from '../../utils/localStorage';
import { fetchUserById } from '../../services/api';
import type { User } from '../../types/user';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import styles from './UserDetails.module.scss';

type TabId = 'general' | 'documents' | 'bank' | 'loans' | 'savings' | 'app';

const tabs: { id: TabId; label: string }[] = [
  { id: 'general', label: 'General Details' },
  { id: 'documents', label: 'Documents' },
  { id: 'bank', label: 'Bank Details' },
  { id: 'loans', label: 'Loans' },
  { id: 'savings', label: 'Savings' },
  { id: 'app', label: 'App and System' },
];

const StarRating: React.FC<{ tier: number }> = ({ tier }) => (
  <div className={styles.stars} aria-label={`Tier ${tier} of 3`}>
    {[1, 2, 3].map(i => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= tier ? '#E9B200' : '#E5E5E5'}>
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
      </svg>
    ))}
  </div>
);

const InfoItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className={styles.infoItem}>
    <span className={styles.infoLabel}>{label}</span>
    <span className={styles.infoValue}>{value || 'N/A'}</span>
  </div>
);

const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('general');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      setIsLoading(true);
      // Try localStorage first (faster UX)
      const cached = getSelectedUser();
      if (cached && cached.id === id) {
        setUser(cached);
        setIsLoading(false);
        return;
      }
      // Fallback to API
      if (id) {
        const fetched = await fetchUserById(id);
        if (fetched) setUser(fetched);
      }
      setIsLoading(false);
    };
    loadUser();
  }, [id]);

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Loading user details...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.notFound}>
        <h2>User not found</h2>
        <button onClick={() => navigate('/dashboard/users')}>Back to Users</button>
      </div>
    );
  }

  const fullName = `${user.profile.firstName} ${user.profile.lastName}`;

  return (
    <div className={styles.userDetailsPage}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <button onClick={() => navigate('/dashboard/users')} className={styles.backBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          Back to Users
        </button>
      </nav>

      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>User Details</h1>
        <div className={styles.actionBtns}>
          <button id="blacklist-btn" className={styles.blacklistBtn}>BLACKLIST USER</button>
          <button id="activate-btn" className={styles.activateBtn}>ACTIVATE USER</button>
        </div>
      </div>

      {/* Profile Card */}
      <div className={styles.profileCard}>
        <div className={styles.profileHeader}>
          <div className={styles.avatarSection}>
            <div className={styles.avatar}>
              <img src={user.profile.avatar} alt={`${fullName}'s avatar`} />
            </div>
            <div>
              <h2 className={styles.userName}>{fullName}</h2>
              <p className={styles.userId}>{user.id}</p>
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.tierSection}>
            <p className={styles.tierLabel}>User's Tier</p>
            <StarRating tier={user.tier} />
          </div>

          <div className={styles.divider} />

          <div className={styles.balanceSection}>
            <p className={styles.balance}>{user.accountBalance}</p>
            <p className={styles.accountInfo}>{user.accountNumber}/{user.guarantor.firstName}'s Bank</p>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabsWrapper}>
          <div className={styles.tabs} role="tablist">
            {tabs.map(tab => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className={styles.tabContent} role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {activeTab === 'general' && (
          <>
            <section className={styles.infoSection}>
              <h3 className={styles.sectionTitle}>Personal Information</h3>
              <div className={styles.infoGrid}>
                <InfoItem label="Full Name" value={fullName} />
                <InfoItem label="Phone Number" value={user.profile.phoneNumber} />
                <InfoItem label="Email Address" value={user.email} />
                <InfoItem label="BVN" value={user.profile.bvn} />
                <InfoItem label="Gender" value={user.profile.gender} />
                <InfoItem label="Marital Status" value="Single" />
                <InfoItem label="Children" value="None" />
                <InfoItem label="Type of Residence" value={user.profile.address.includes('Duplex') ? 'Duplex' : 'Flat'} />
              </div>
            </section>

            <section className={styles.infoSection}>
              <h3 className={styles.sectionTitle}>Education and Employment</h3>
              <div className={styles.infoGrid}>
                <InfoItem label="Level of Education" value={user.education.level} />
                <InfoItem label="Employment Status" value={user.education.employmentStatus} />
                <InfoItem label="Sector of Employment" value={user.education.sector} />
                <InfoItem label="Duration of Employment" value={user.education.duration} />
                <InfoItem label="Office Email" value={user.education.officeEmail} />
                <InfoItem label="Monthly Income" value={`${user.education.monthlyIncome[0]} - ${user.education.monthlyIncome[1]}`} />
                <InfoItem label="Loan Repayment" value={user.education.loanRepayment} />
              </div>
            </section>

            <section className={styles.infoSection}>
              <h3 className={styles.sectionTitle}>Socials</h3>
              <div className={styles.infoGrid}>
                <InfoItem label="Twitter" value={user.socials.twitter} />
                <InfoItem label="Facebook" value={user.socials.facebook} />
                <InfoItem label="Instagram" value={user.socials.instagram} />
              </div>
            </section>

            <section className={styles.infoSection}>
              <h3 className={styles.sectionTitle}>Guarantor</h3>
              <div className={styles.infoGrid}>
                <InfoItem label="Full Name" value={`${user.guarantor.firstName} ${user.guarantor.lastName}`} />
                <InfoItem label="Phone Number" value={user.guarantor.phoneNumber} />
                <InfoItem label="Email Address" value={`${user.guarantor.firstName.toLowerCase()}@gmail.com`} />
                <InfoItem label="Relationship" value={user.guarantor.relationship} />
              </div>
            </section>
          </>
        )}

        {activeTab === 'documents' && (
          <section className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Documents</h3>
            <div className={styles.emptyState}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="#E5E5E5"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
              <p>No documents uploaded</p>
            </div>
          </section>
        )}

        {activeTab === 'bank' && (
          <section className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Bank Details</h3>
            <div className={styles.infoGrid}>
              <InfoItem label="Bank Name" value={user.guarantor.firstName + "'s Bank"} />
              <InfoItem label="Account Number" value={user.accountNumber} />
              <InfoItem label="Account Name" value={fullName} />
            </div>
          </section>
        )}

        {(activeTab === 'loans' || activeTab === 'savings' || activeTab === 'app') && (
          <section className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>{tabs.find(t => t.id === activeTab)?.label}</h3>
            <div className={styles.emptyState}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="#E5E5E5"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/></svg>
              <p>No data available</p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default UserDetails;
