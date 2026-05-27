import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '../../services/api';
import { saveSelectedUser } from '../../utils/localStorage';
import type { User, UserStatus } from '../../types/user';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import Pagination from '../../components/Pagination/Pagination';
import styles from './Users.module.scss';

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100];

interface FilterState {
  organization: string;
  username: string;
  email: string;
  date: string;
  phoneNumber: string;
  status: string;
}

const initialFilter: FilterState = { organization: '', username: '', email: '', date: '', phoneNumber: '', status: '' };

const statCards = [
  { id: 'total-users', label: 'Users', color: '#DF18FF', bg: 'rgba(223,24,255,0.1)', icon: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#DF18FF"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
  )},
  { id: 'active-users', label: 'Active Users', color: '#5718FF', bg: 'rgba(87,24,255,0.1)', icon: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#5718FF"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/></svg>
  )},
  { id: 'users-with-loans', label: 'Users with Loans', color: '#F55F44', bg: 'rgba(245,95,68,0.1)', icon: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#F55F44"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
  )},
  { id: 'users-with-savings', label: 'Users with Savings', color: '#FF3366', bg: 'rgba(255,51,102,0.1)', icon: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF3366"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
  )},
];

const Users: React.FC = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filter, setFilter] = useState<FilterState>(initialFilter);
  const [showFilter, setShowFilter] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [tempFilter, setTempFilter] = useState<FilterState>(initialFilter);

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const stats = useMemo(() => ({
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    usersWithLoans: Math.floor(users.length * 0.4),
    usersWithSavings: Math.floor(users.length * 0.6),
  }), [users]);

  const statValues = [stats.totalUsers, stats.activeUsers, stats.usersWithLoans, stats.usersWithSavings];

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchOrg = !filter.organization || user.orgName.toLowerCase().includes(filter.organization.toLowerCase());
      const matchUser = !filter.username || user.userName.toLowerCase().includes(filter.username.toLowerCase());
      const matchEmail = !filter.email || user.email.toLowerCase().includes(filter.email.toLowerCase());
      const matchPhone = !filter.phoneNumber || user.phoneNumber.includes(filter.phoneNumber);
      const matchStatus = !filter.status || user.status === filter.status;
      const matchDate = !filter.date || user.createdAt.includes(filter.date);
      return matchOrg && matchUser && matchEmail && matchPhone && matchStatus && matchDate;
    });
  }, [users, filter]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleViewDetails = (user: User) => {
    saveSelectedUser(user);
    navigate(`/dashboard/users/${user.id}`);
    setActiveMenuId(null);
  };

  const handleApplyFilter = () => {
    setFilter(tempFilter);
    setCurrentPage(1);
    setShowFilter(false);
  };

  const handleResetFilter = () => {
    setTempFilter(initialFilter);
    setFilter(initialFilter);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setActiveMenuId(null);
  };

  return (
    <div className={styles.usersPage}>
      <h1 className={styles.pageTitle}>Users</h1>

      {/* Stat Cards */}
      <div className={styles.statsGrid} role="region" aria-label="User statistics">
        {statCards.map((card, i) => (
          <div key={card.id} id={card.id} className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: card.bg }}>
              <card.icon />
            </div>
            <div className={styles.statLabel}>{card.label}</div>
            <div className={styles.statValue}>
              {isLoading ? '...' : statValues[i].toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* Users Table */}
      <div className={styles.tableCard}>
        {isLoading ? (
          <div className={styles.loading} aria-live="polite">
            <div className={styles.spinner} />
            <p>Loading users...</p>
          </div>
        ) : (
          <>
            <div className={styles.tableWrapper} role="region" aria-label="Users table">
              <table className={styles.table} id="users-table">
                <thead>
                  <tr>
                    {(['Organization', 'Username', 'Email', 'Phone Number', 'Date Joined', 'Status'] as const).map(col => (
                      <th key={col}>
                        <div className={styles.thContent}>
                          {col}
                          <button
                            className={styles.filterIcon}
                            onClick={() => setShowFilter(!showFilter)}
                            aria-label={`Filter by ${col}`}
                          >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M1.333 2.667h13.334v1.666L9.333 9.667v3.666L6.667 15V9.667L1.333 4.333V2.667z" stroke="#545F7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                        </div>
                      </th>
                    ))}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map(user => (
                    <tr key={user.id} className={styles.tableRow}>
                      <td>{user.orgName}</td>
                      <td>{user.userName}</td>
                      <td>{user.email}</td>
                      <td>{user.phoneNumber}</td>
                      <td>{user.createdAt}</td>
                      <td><StatusBadge status={user.status} /></td>
                      <td>
                        <div className={styles.actionCell}>
                          <button
                            className={styles.actionBtn}
                            onClick={() => setActiveMenuId(activeMenuId === user.id ? null : user.id)}
                            aria-label={`Actions for ${user.userName}`}
                            aria-expanded={activeMenuId === user.id}
                          >
                            <svg width="4" height="18" viewBox="0 0 4 18" fill="#545F7D">
                              <circle cx="2" cy="2" r="2"/>
                              <circle cx="2" cy="9" r="2"/>
                              <circle cx="2" cy="16" r="2"/>
                            </svg>
                          </button>
                          {activeMenuId === user.id && (
                            <div className={styles.actionMenu} role="menu">
                              <button role="menuitem" onClick={() => handleViewDetails(user)}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="#545F7D"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                                View Details
                              </button>
                              <button role="menuitem">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="#545F7D"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                                Blacklist User
                              </button>
                              <button role="menuitem">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="#545F7D"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                                Activate User
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Filter Dropdown — inside tableWrapper, anchors below thead */}
              {showFilter && (
                <div className={styles.filterDropdown} role="dialog" aria-label="Filter users">
                  <div className={styles.filterGrid}>
                    {(['organization','username','email','date','phoneNumber'] as const).map(field => (
                      <div key={field} className={styles.filterField}>
                        <label htmlFor={`filter-${field}`}>{field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g,' $1')}</label>
                        <input
                          id={`filter-${field}`}
                          type={field === 'date' ? 'date' : 'text'}
                          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                          value={tempFilter[field]}
                          onChange={e => setTempFilter(p => ({ ...p, [field]: e.target.value }))}
                        />
                      </div>
                    ))}
                    <div className={styles.filterField}>
                      <label htmlFor="filter-status">Status</label>
                      <select
                        id="filter-status"
                        value={tempFilter.status}
                        onChange={e => setTempFilter(p => ({ ...p, status: e.target.value }))}
                      >
                        <option value="">Select</option>
                        {(['active','inactive','pending','blacklisted'] as UserStatus[]).map(s => (
                          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className={styles.filterActions}>
                    <button className={styles.resetBtn} onClick={handleResetFilter}>Reset</button>
                    <button className={styles.applyBtn} onClick={handleApplyFilter}>Filter</button>
                  </div>
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className={styles.paginationRow}>
              <div className={styles.paginationInfo}>
                Showing
                <select
                  id="items-per-page"
                  value={itemsPerPage}
                  onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                  aria-label="Items per page"
                >
                  {ITEMS_PER_PAGE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
                out of {filteredUsers.length}
              </div>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Users;
