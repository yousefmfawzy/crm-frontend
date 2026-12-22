import { useEffect, useMemo, useState } from 'react'
import {
  approvalsSeed,
  companyProfile,
  customersSeed,
  dealsSeed,
  kpisByRole,
  leadsSeed,
  navigationByRole,
  navMeta,
  notificationsSeed,
  propertiesSeed,
  reportsSeed,
  roleLabels,
  sampleUsers,
  settingsPanels,
  teamSeed,
  activitiesSeed,
} from './mockData'

const uiCopy = {
  en: {
    loginTitle: 'Egyptian real estate CRM',
    loginSubtitle:
      'Responsive frontend demo with role-based access, sample data, pipeline visibility, and polished CRM workflows.',
    signIn: 'Enter dashboard',
    chooseRole: 'Choose role',
    chooseUser: 'Choose demo user',
    searchPlaceholder: 'Search current module',
    advancedFilters: 'Advanced filters',
    quickActions: 'Quick actions',
    addCustomer: 'Add customer',
    addLead: 'New lead',
    scheduleVisit: 'Schedule visit',
    recentActivity: 'Recent activity',
    notifications: 'Notifications',
    approvals: 'Approvals',
    overview: 'Overview',
    pipeline: 'Pipeline',
    leaderboard: 'Leaderboard',
    reports: 'Reports',
    noResults: 'No records match the current search or filters.',
    mobileMenu: 'Menu',
    signOut: 'Sign out',
    language: 'AR',
    save: 'Save',
    cancel: 'Cancel',
    welcome: 'Good morning',
    customerFormTitle: 'Add customer manually',
    leadFormTitle: 'Capture a new lead',
    visitFormTitle: 'Schedule follow-up visit',
    all: 'All',
  },
  ar: {
    loginTitle: 'نظام CRM عقاري مصري',
    loginSubtitle:
      'واجهة أمامية متجاوبة مع صلاحيات حسب الدور وبيانات واقعية ولوحات متابعة احترافية.',
    signIn: 'دخول النظام',
    chooseRole: 'اختر الدور',
    chooseUser: 'اختر مستخدم تجريبي',
    searchPlaceholder: 'ابحث داخل الصفحة الحالية',
    advancedFilters: 'فلاتر متقدمة',
    quickActions: 'إجراءات سريعة',
    addCustomer: 'إضافة عميل',
    addLead: 'عميل محتمل جديد',
    scheduleVisit: 'جدولة زيارة',
    recentActivity: 'آخر الأنشطة',
    notifications: 'الإشعارات',
    approvals: 'الموافقات',
    overview: 'نظرة عامة',
    pipeline: 'خط الصفقات',
    leaderboard: 'لوحة الصدارة',
    reports: 'التقارير',
    noResults: 'لا توجد نتائج مطابقة للبحث أو الفلاتر الحالية.',
    mobileMenu: 'القائمة',
    signOut: 'تسجيل الخروج',
    language: 'EN',
    save: 'حفظ',
    cancel: 'إلغاء',
    welcome: 'صباح الخير',
    customerFormTitle: 'إضافة عميل يدويًا',
    leadFormTitle: 'تسجيل عميل محتمل جديد',
    visitFormTitle: 'جدولة زيارة متابعة',
    all: 'الكل',
  },
}

const stageOptions = ['all', 'new', 'contacted', 'qualified', 'negotiation', 'won', 'lost']
const priorityOptions = ['all', 'high', 'medium', 'low']
const dealStages = ['all', 'proposal', 'negotiation', 'legal', 'closed']

const initialCustomerForm = {
  name: '',
  phone: '',
  whatsapp: '',
  email: '',
  preferredArea: '',
  budget: '',
  propertyType: '',
  source: '',
  assignedSalesId: 'staff-1',
  notes: '',
}

const initialLeadForm = {
  name: '',
  stage: 'new',
  ownerId: 'staff-1',
  priority: 'medium',
  source: 'Website',
  budget: '',
  location: 'New Cairo',
  propertyType: 'Apartment',
  phone: '',
  reminder: '',
  notes: '',
}

const initialVisitForm = {
  customerId: '',
  date: '18 Mar 2026',
  time: '12:00',
  propertyId: '',
  note: '',
}

function App() {
  const [language, setLanguage] = useState('en')
  const [loginRole, setLoginRole] = useState('manager')
  const [loginUserId, setLoginUserId] = useState('mgr-1')
  const [session, setSession] = useState({
    loggedIn: false,
    role: 'manager',
    userId: 'mgr-1',
  })
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [leadStageFilter, setLeadStageFilter] = useState('all')
  const [leadPriorityFilter, setLeadPriorityFilter] = useState('all')
  const [dealStageFilter, setDealStageFilter] = useState('all')
  const [customerModalOpen, setCustomerModalOpen] = useState(false)
  const [leadModalOpen, setLeadModalOpen] = useState(false)
  const [visitModalOpen, setVisitModalOpen] = useState(false)
  const [customerForm, setCustomerForm] = useState(initialCustomerForm)
  const [leadForm, setLeadForm] = useState(initialLeadForm)
  const [visitForm, setVisitForm] = useState(initialVisitForm)
  const [leads, setLeads] = useState(leadsSeed)
  const [customers, setCustomers] = useState(customersSeed)
  const [properties] = useState(propertiesSeed)
  const [deals] = useState(dealsSeed)
  const [activities, setActivities] = useState(activitiesSeed)
  const [selectedLeadId, setSelectedLeadId] = useState(leadsSeed[0].id)

  const ui = uiCopy[language]
  const isArabic = language === 'ar'
  const currentUser = sampleUsers.find((user) => user.id === session.userId) ?? sampleUsers[0]
  const availableNav = navigationByRole[session.role]
  const selectableUsers = sampleUsers.filter((user) => user.role === loginRole)

  useEffect(() => {
    if (!selectableUsers.some((user) => user.id === loginUserId)) {
      setLoginUserId(selectableUsers[0]?.id ?? 'mgr-1')
    }
  }, [loginRole, loginUserId, selectableUsers])

  useEffect(() => {
    if (session.loggedIn && !availableNav.includes(activePage)) {
      setActivePage('dashboard')
    }
  }, [activePage, availableNav, session.loggedIn])

  const reportingStaffIds = useMemo(() => {
    if (session.role === 'manager') {
      return sampleUsers.filter((user) => user.role !== 'manager').map((user) => user.id)
    }

    if (session.role === 'leader') {
      return [
        ...teamSeed.filter((member) => member.leaderId === session.userId).map((member) => member.id),
        session.userId,
      ]
    }

    return [session.userId]
  }, [session.role, session.userId])

  const userLookup = useMemo(
    () => Object.fromEntries(sampleUsers.map((user) => [user.id, user])),
    [],
  )
  const customerLookup = useMemo(
    () => Object.fromEntries(customers.map((customer) => [customer.id, customer])),
    [customers],
  )
  const propertyLookup = useMemo(
    () => Object.fromEntries(properties.map((property) => [property.id, property])),
    [properties],
  )

  const visibleLeads = useMemo(() => {
    return leads.filter((lead) => {
      if (session.role === 'manager') {
        return true
      }

      return reportingStaffIds.includes(lead.ownerId)
    })
  }, [leads, reportingStaffIds, session.role])

  const visibleCustomers = useMemo(() => {
    return customers.filter((customer) => {
      if (session.role === 'manager') {
        return true
      }

      return reportingStaffIds.includes(customer.assignedSalesId)
    })
  }, [customers, reportingStaffIds, session.role])

  const visibleProperties = useMemo(() => {
    return properties.filter((property) => {
      if (session.role === 'manager' || session.role === 'leader') {
        return true
      }

      return property.assignedAgentId === session.userId
    })
  }, [properties, session.role, session.userId])

  const visibleDeals = useMemo(() => {
    return deals.filter((deal) => {
      if (session.role === 'manager') {
        return true
      }

      return reportingStaffIds.includes(deal.ownerId)
    })
  }, [deals, reportingStaffIds, session.role])

  const visibleActivities = useMemo(() => {
    return activities.filter((activity) => {
      if (session.role === 'manager') {
        return true
      }

      return reportingStaffIds.includes(activity.ownerId)
    })
  }, [activities, reportingStaffIds, session.role])

  const visibleTeam = useMemo(() => {
    if (session.role === 'manager') {
      return teamSeed
    }

    if (session.role === 'leader') {
      return teamSeed.filter((member) => member.leaderId === session.userId)
    }

    return []
  }, [session.role, session.userId])

  const visibleNotifications = notificationsSeed.filter((item) => item.roleScope.includes(session.role))
  const visibleApprovals =
    session.role === 'manager'
      ? approvalsSeed.filter((approval) => approval.level === 'manager')
      : approvalsSeed.filter((approval) => approval.level === 'leader')

  const filteredLeads = visibleLeads.filter((lead) => {
    const matchesStage = leadStageFilter === 'all' || lead.stage === leadStageFilter
    const matchesPriority = leadPriorityFilter === 'all' || lead.priority === leadPriorityFilter
    const searchBlob = `${lead.name} ${lead.location} ${lead.propertyType} ${lead.source}`.toLowerCase()
    const matchesQuery = searchBlob.includes(query.toLowerCase())

    return matchesStage && matchesPriority && matchesQuery
  })

  const filteredCustomers = visibleCustomers.filter((customer) => {
    const searchBlob =
      `${customer.name} ${customer.phone} ${customer.preferredArea} ${customer.propertyType}`.toLowerCase()
    return searchBlob.includes(query.toLowerCase())
  })

  const filteredProperties = visibleProperties.filter((property) => {
    const searchBlob =
      `${property.project} ${property.location} ${property.developer} ${property.unit}`.toLowerCase()
    return searchBlob.includes(query.toLowerCase())
  })

  const filteredDeals = visibleDeals.filter((deal) => {
    const customer = customerLookup[deal.customerId]
    const property = propertyLookup[deal.propertyId]
    const searchBlob = `${deal.id} ${deal.stage} ${customer?.name ?? ''} ${property?.project ?? ''}`.toLowerCase()
    const matchesStage = dealStageFilter === 'all' || deal.stage === dealStageFilter
    return matchesStage && searchBlob.includes(query.toLowerCase())
  })

  const filteredActivities = visibleActivities.filter((activity) => {
    const customer = customerLookup[activity.customerId]
    const searchBlob = `${activity.title} ${activity.detail} ${customer?.name ?? ''}`.toLowerCase()
    return searchBlob.includes(query.toLowerCase())
  })

  const selectedLead =
    filteredLeads.find((lead) => lead.id === selectedLeadId) ??
    filteredLeads[0] ??
    visibleLeads[0] ??
    null

  useEffect(() => {
    if (selectedLead?.id && selectedLead.id !== selectedLeadId) {
      setSelectedLeadId(selectedLead.id)
    }
  }, [selectedLead, selectedLeadId])

  const activityGroups = visibleCustomers
    .map((customer) => ({
      customer,
      items: filteredActivities.filter((activity) => activity.customerId === customer.id),
    }))
    .filter((group) => group.items.length > 0)

  const quickAction = {
    leads: { label: ui.addLead, onClick: () => setLeadModalOpen(true) },
    customers: { label: ui.addCustomer, onClick: () => setCustomerModalOpen(true) },
    activities: {
      label: ui.scheduleVisit,
      onClick: () => {
        setVisitForm({
          ...initialVisitForm,
          customerId: visibleCustomers[0]?.id ?? '',
          propertyId: visibleProperties[0]?.id ?? '',
        })
        setVisitModalOpen(true)
      },
    },
  }[activePage]

  const handleLogin = () => {
    setSession({ loggedIn: true, role: loginRole, userId: loginUserId })
    setSidebarOpen(false)
    setActivePage('dashboard')
  }

  const handlePersonaSwitch = (userId) => {
    const nextUser = sampleUsers.find((user) => user.id === userId)
    if (!nextUser) {
      return
    }

    setSession({ loggedIn: true, role: nextUser.role, userId: nextUser.id })
    setActivePage('dashboard')
  }

  const handleCustomerSubmit = (event) => {
    event.preventDefault()

    const nextCustomer = {
      ...customerForm,
      id: `CU-${2000 + customers.length + 1}`,
      status: 'active',
    }

    setCustomers([nextCustomer, ...customers])
    setCustomerForm(initialCustomerForm)
    setCustomerModalOpen(false)
    setActivePage('customers')
  }

  const handleLeadSubmit = (event) => {
    event.preventDefault()

    const nextLead = {
      ...leadForm,
      id: `LD-${1042 + leads.length}`,
      lastContact: 'Just now',
      reminder: leadForm.reminder || 'Follow up within 24 hours',
    }

    setLeads([nextLead, ...leads])
    setLeadForm(initialLeadForm)
    setLeadModalOpen(false)
    setActivePage('leads')
  }

  const handleVisitSubmit = (event) => {
    event.preventDefault()

    const nextActivity = {
      id: `AC-${activities.length + 1}`,
      customerId: visitForm.customerId,
      ownerId: session.role === 'staff' ? session.userId : reportingStaffIds[0] ?? session.userId,
      type: 'visit',
      title: 'Follow-up visit scheduled',
      time: visitForm.time,
      date: visitForm.date,
      detail: `${propertyLookup[visitForm.propertyId]?.project ?? 'Project'} - ${visitForm.note || 'Pending confirmation'}`,
    }

    setActivities([nextActivity, ...activities])
    setVisitForm(initialVisitForm)
    setVisitModalOpen(false)
    setActivePage('activities')
  }

  if (!session.loggedIn) {
    return (
      <div className="login-screen" dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="login-panel glass-card">
          <div className="eyebrow">
            <span className="dot"></span>
            {companyProfile.name}
          </div>
          <h1>{ui.loginTitle}</h1>
          <p className="login-copy">{ui.loginSubtitle}</p>

          <div className="role-grid">
            {Object.entries(roleLabels).map(([roleKey, label]) => (
              <button
                key={roleKey}
                type="button"
                className={`role-card ${loginRole === roleKey ? 'selected' : ''}`}
                onClick={() => setLoginRole(roleKey)}
              >
                <strong>{label}</strong>
                <span>{getRoleDescription(roleKey, language)}</span>
              </button>
            ))}
          </div>

          <div className="login-form-grid">
            <label className="field">
              <span>{ui.chooseRole}</span>
              <select value={loginRole} onChange={(event) => setLoginRole(event.target.value)}>
                {Object.entries(roleLabels).map(([roleKey, label]) => (
                  <option key={roleKey} value={roleKey}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>{ui.chooseUser}</span>
              <select value={loginUserId} onChange={(event) => setLoginUserId(event.target.value)}>
                {selectableUsers.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="login-footer">
            <div>
              <p className="muted-label">{companyProfile.accent}</p>
              <p className="muted-copy">English / Arabic-ready responsive layout</p>
            </div>
            <div className="stack-row">
              <button type="button" className="ghost-button" onClick={() => setLanguage(isArabic ? 'en' : 'ar')}>
                {ui.language}
              </button>
              <button type="button" className="primary-button" onClick={handleLogin}>
                {ui.signIn}
              </button>
            </div>
          </div>
        </div>

        <div className="login-highlight">
          <div className="glass-card highlight-card">
            <span className="section-tag">CRM Preview</span>
            <h2>Sales, properties, approvals, and customer follow-up in one place.</h2>
            <div className="highlight-grid">
              {kpisByRole.manager.slice(0, 4).map((kpi) => (
                <MetricCard key={kpi.id} item={kpi} compact />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell" dir={isArabic ? 'rtl' : 'ltr'}>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">NC</div>
          <div>
            <strong>{companyProfile.name}</strong>
            <p>{roleLabels[session.role]}</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {availableNav.map((item) => (
            <button
              key={item}
              type="button"
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => {
                setActivePage(item)
                setSidebarOpen(false)
              }}
            >
              <span className="nav-icon">{navMeta[item].label.slice(0, 1)}</span>
              <span>{isArabic ? navMeta[item].ar : navMeta[item].label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer glass-card">
          <p className="muted-label">{ui.quickActions}</p>
          <div className="sidebar-stats">
            <div>
              <span>Today</span>
              <strong>{session.role === 'staff' ? '7 follow-ups' : '11 approvals / follow-ups'}</strong>
            </div>
            <div>
              <span>Focus</span>
              <strong>{session.role === 'manager' ? 'West Cairo team' : 'High-intent pipeline'}</strong>
            </div>
          </div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-title">
            <button type="button" className="menu-button" onClick={() => setSidebarOpen((open) => !open)}>
              {ui.mobileMenu}
            </button>
            <div>
              <p className="muted-label">
                {ui.welcome}, {currentUser.name}
              </p>
              <h2>{isArabic ? navMeta[activePage].ar : navMeta[activePage].label}</h2>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={ui.searchPlaceholder}
              />
            </div>

            <select
              className="persona-select"
              value={session.userId}
              onChange={(event) => handlePersonaSwitch(event.target.value)}
            >
              {sampleUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} - {roleLabels[user.role]}
                </option>
              ))}
            </select>

            <button type="button" className="ghost-button" onClick={() => setLanguage(isArabic ? 'en' : 'ar')}>
              {ui.language}
            </button>

            {quickAction && (
              <button type="button" className="primary-button" onClick={quickAction.onClick}>
                {quickAction.label}
              </button>
            )}

            <button
              type="button"
              className="ghost-button"
              onClick={() => setSession({ loggedIn: false, role: session.role, userId: session.userId })}
            >
              {ui.signOut}
            </button>
          </div>
        </header>

        <main className="dashboard-content">{renderPage()}</main>
      </div>

      <Modal title={ui.customerFormTitle} open={customerModalOpen} onClose={() => setCustomerModalOpen(false)}>
        <form className="modal-form" onSubmit={handleCustomerSubmit}>
          {[
            ['name', 'Full name'],
            ['phone', 'Phone'],
            ['whatsapp', 'WhatsApp'],
            ['email', 'Email'],
            ['preferredArea', 'Preferred area'],
            ['budget', 'Budget'],
            ['propertyType', 'Property type'],
            ['source', 'Source'],
          ].map(([name, label]) => (
            <label key={name} className="field">
              <span>{label}</span>
              <input
                required
                value={customerForm[name]}
                onChange={(event) => setCustomerForm({ ...customerForm, [name]: event.target.value })}
              />
            </label>
          ))}

          <label className="field">
            <span>Assigned sales</span>
            <select
              value={customerForm.assignedSalesId}
              onChange={(event) =>
                setCustomerForm({ ...customerForm, assignedSalesId: event.target.value })
              }
            >
              {sampleUsers
                .filter((user) => user.role !== 'manager')
                .map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
            </select>
          </label>

          <label className="field field-wide">
            <span>Notes</span>
            <textarea
              rows="4"
              value={customerForm.notes}
              onChange={(event) => setCustomerForm({ ...customerForm, notes: event.target.value })}
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="ghost-button" onClick={() => setCustomerModalOpen(false)}>
              {ui.cancel}
            </button>
            <button type="submit" className="primary-button">
              {ui.save}
            </button>
          </div>
        </form>
      </Modal>

      <Modal title={ui.leadFormTitle} open={leadModalOpen} onClose={() => setLeadModalOpen(false)}>
        <form className="modal-form" onSubmit={handleLeadSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              required
              value={leadForm.name}
              onChange={(event) => setLeadForm({ ...leadForm, name: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Phone</span>
            <input
              required
              value={leadForm.phone}
              onChange={(event) => setLeadForm({ ...leadForm, phone: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Owner</span>
            <select
              value={leadForm.ownerId}
              onChange={(event) => setLeadForm({ ...leadForm, ownerId: event.target.value })}
            >
              {sampleUsers
                .filter((user) => user.role !== 'manager')
                .map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
            </select>
          </label>
          <label className="field">
            <span>Priority</span>
            <select
              value={leadForm.priority}
              onChange={(event) => setLeadForm({ ...leadForm, priority: event.target.value })}
            >
              {priorityOptions.slice(1).map((priority) => (
                <option key={priority} value={priority}>
                  {titleize(priority)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Source</span>
            <input
              required
              value={leadForm.source}
              onChange={(event) => setLeadForm({ ...leadForm, source: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Budget</span>
            <input
              required
              value={leadForm.budget}
              onChange={(event) => setLeadForm({ ...leadForm, budget: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Location</span>
            <input
              required
              value={leadForm.location}
              onChange={(event) => setLeadForm({ ...leadForm, location: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Property type</span>
            <input
              required
              value={leadForm.propertyType}
              onChange={(event) => setLeadForm({ ...leadForm, propertyType: event.target.value })}
            />
          </label>
          <label className="field field-wide">
            <span>Reminder</span>
            <input
              value={leadForm.reminder}
              onChange={(event) => setLeadForm({ ...leadForm, reminder: event.target.value })}
            />
          </label>
          <label className="field field-wide">
            <span>Notes</span>
            <textarea
              rows="4"
              value={leadForm.notes}
              onChange={(event) => setLeadForm({ ...leadForm, notes: event.target.value })}
            />
          </label>
          <div className="modal-actions">
            <button type="button" className="ghost-button" onClick={() => setLeadModalOpen(false)}>
              {ui.cancel}
            </button>
            <button type="submit" className="primary-button">
              {ui.save}
            </button>
          </div>
        </form>
      </Modal>

      <Modal title={ui.visitFormTitle} open={visitModalOpen} onClose={() => setVisitModalOpen(false)}>
        <form className="modal-form" onSubmit={handleVisitSubmit}>
          <label className="field">
            <span>Customer</span>
            <select
              required
              value={visitForm.customerId}
              onChange={(event) => setVisitForm({ ...visitForm, customerId: event.target.value })}
            >
              {visibleCustomers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Date</span>
            <input value={visitForm.date} onChange={(event) => setVisitForm({ ...visitForm, date: event.target.value })} />
          </label>
          <label className="field">
            <span>Time</span>
            <input value={visitForm.time} onChange={(event) => setVisitForm({ ...visitForm, time: event.target.value })} />
          </label>
          <label className="field">
            <span>Property</span>
            <select
              required
              value={visitForm.propertyId}
              onChange={(event) => setVisitForm({ ...visitForm, propertyId: event.target.value })}
            >
              {visibleProperties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.project} - {property.unit}
                </option>
              ))}
            </select>
          </label>
          <label className="field field-wide">
            <span>Note</span>
            <textarea
              rows="4"
              value={visitForm.note}
              onChange={(event) => setVisitForm({ ...visitForm, note: event.target.value })}
            />
          </label>
          <div className="modal-actions">
            <button type="button" className="ghost-button" onClick={() => setVisitModalOpen(false)}>
              {ui.cancel}
            </button>
            <button type="submit" className="primary-button">
              {ui.save}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )

  function renderPage() {
    switch (activePage) {
      case 'dashboard':
        return (
          <>
            <section className="hero-strip glass-card">
              <div>
                <span className="section-tag">{ui.overview}</span>
                <h1>
                  {companyProfile.name} <span>CRM cockpit</span>
                </h1>
                <p>
                  {session.role === 'manager' &&
                    'Track company-wide sales, approvals, and lead flow across Cairo, Giza, the North Coast, and the New Capital.'}
                  {session.role === 'leader' &&
                    'Monitor team activity, rebalance assignments, and push high-intent deals closer to closing.'}
                  {session.role === 'staff' &&
                    'Stay focused on your own pipeline, follow-ups, site visits, and daily customer activity.'}
                </p>
              </div>

              <div className="hero-highlights">
                <InfoTile label="Branch" value={currentUser.branch} />
                <InfoTile label="Role" value={roleLabels[session.role]} />
                <InfoTile
                  label="Pending"
                  value={session.role === 'staff' ? `${visibleNotifications.length} alerts` : `${visibleApprovals.length} approvals`}
                />
              </div>
            </section>

            <section className="metric-grid">
              {kpisByRole[session.role].map((item) => (
                <MetricCard key={item.id} item={item} />
              ))}
            </section>

            <section className="content-grid two-thirds">
              <Card
                title="Monthly sales performance"
                subtitle="EGP million closed or in legal processing"
                actions={<Badge tone="success">{ui.reports}</Badge>}
              >
                <BarChart items={reportsSeed.monthlyPerformance} suffix="M" />
              </Card>

              <Card title="Lead source quality" subtitle="Conversion-weighted channel mix">
                <HorizontalBars items={reportsSeed.leadSources} />
              </Card>
            </section>

            <section className="content-grid two-thirds">
              <Card title={ui.recentActivity} subtitle="Live timeline">
                <Timeline activities={filteredActivities.slice(0, 4)} customerLookup={customerLookup} />
              </Card>

              <Card title={ui.notifications} subtitle="Reminders and workflow signals">
                <NotificationList items={visibleNotifications} compact />
              </Card>
            </section>

            {(session.role === 'manager' || session.role === 'leader') && (
              <section className="content-grid two-thirds">
                <Card title={ui.approvals} subtitle="Requests waiting for action">
                  <ApprovalList items={visibleApprovals} compact />
                </Card>

                <Card title={ui.leaderboard} subtitle="Current monthly ranking">
                  <Leaderboard items={teamSeed} userLookup={userLookup} />
                </Card>
              </section>
            )}
          </>
        )

      case 'leads':
        return (
          <>
            <section className="filter-row glass-card">
              <div className="stack-row wrap">
                <span className="muted-label">{ui.advancedFilters}</span>
                {stageOptions.map((stage) => (
                  <FilterChip
                    key={stage}
                    active={leadStageFilter === stage}
                    onClick={() => setLeadStageFilter(stage)}
                    label={stage === 'all' ? ui.all : titleize(stage)}
                  />
                ))}
              </div>

              <div className="stack-row wrap">
                {priorityOptions.map((priority) => (
                  <FilterChip
                    key={priority}
                    active={leadPriorityFilter === priority}
                    onClick={() => setLeadPriorityFilter(priority)}
                    label={priority === 'all' ? ui.all : titleize(priority)}
                  />
                ))}
              </div>
            </section>

            <section className="content-grid two-thirds">
              <Card title="Leads pipeline" subtitle={`${filteredLeads.length} visible leads`}>
                <div className="table-shell">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Stage</th>
                        <th>Owner</th>
                        <th>Budget</th>
                        <th>Location</th>
                        <th>Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} onClick={() => setSelectedLeadId(lead.id)}>
                          <td>
                            <strong>{lead.name}</strong>
                            <span>{lead.phone}</span>
                          </td>
                          <td>
                            <Badge tone={lead.stage}>{titleize(lead.stage)}</Badge>
                          </td>
                          <td>{userLookup[lead.ownerId]?.name}</td>
                          <td>{lead.budget}</td>
                          <td>{lead.location}</td>
                          <td>{lead.source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredLeads.length === 0 && <EmptyState text={ui.noResults} />}
                </div>
              </Card>

              <Card title="Lead detail" subtitle={selectedLead?.id ?? 'No lead selected'}>
                {selectedLead ? (
                  <div className="detail-panel">
                    <div className="detail-header">
                      <div>
                        <h3>{selectedLead.name}</h3>
                        <p>{selectedLead.phone}</p>
                      </div>
                      <Badge tone={selectedLead.priority}>{titleize(selectedLead.priority)}</Badge>
                    </div>
                    <div className="detail-grid">
                      <InfoTile label="Stage" value={titleize(selectedLead.stage)} />
                      <InfoTile label="Owner" value={userLookup[selectedLead.ownerId]?.name} />
                      <InfoTile label="Budget" value={selectedLead.budget} />
                      <InfoTile label="Type" value={selectedLead.propertyType} />
                    </div>
                    <div className="note-block">
                      <strong>Notes</strong>
                      <p>{selectedLead.notes}</p>
                    </div>
                    <div className="note-block">
                      <strong>Reminder</strong>
                      <p>{selectedLead.reminder}</p>
                    </div>
                  </div>
                ) : (
                  <EmptyState text={ui.noResults} />
                )}
              </Card>
            </section>
          </>
        )

      case 'customers':
        return (
          <section className="content-grid single">
            <Card title="Customer profiles" subtitle={`${filteredCustomers.length} customer records`}>
              <div className="table-shell">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Contact</th>
                      <th>Preferred area</th>
                      <th>Budget</th>
                      <th>Property type</th>
                      <th>Assigned sales</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map((customer) => (
                      <tr key={customer.id}>
                        <td>
                          <strong>{customer.name}</strong>
                          <span>{customer.source}</span>
                        </td>
                        <td>
                          <strong>{customer.phone}</strong>
                          <span>{customer.email}</span>
                        </td>
                        <td>{customer.preferredArea}</td>
                        <td>{customer.budget}</td>
                        <td>{customer.propertyType}</td>
                        <td>{userLookup[customer.assignedSalesId]?.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredCustomers.length === 0 && <EmptyState text={ui.noResults} />}
              </div>
            </Card>
          </section>
        )

      case 'properties':
        return (
          <section className="card-grid">
            {filteredProperties.map((property) => (
              <Card
                key={property.id}
                title={property.project}
                subtitle={`${property.unit} • ${property.location}`}
                actions={<Badge tone={property.status}>{titleize(property.status)}</Badge>}
              >
                <div className="property-meta">
                  <InfoTile label="Price" value={property.price} />
                  <InfoTile label="Area" value={property.area} />
                  <InfoTile label="Developer" value={property.developer} />
                  <InfoTile label="Delivery" value={property.deliveryDate} />
                  <InfoTile label="Plan" value={property.paymentPlan} />
                  <InfoTile label="Agent" value={userLookup[property.assignedAgentId]?.name} />
                </div>
              </Card>
            ))}
            {filteredProperties.length === 0 && <EmptyState text={ui.noResults} />}
          </section>
        )

      case 'deals':
        return (
          <>
            <section className="filter-row glass-card">
              <div className="stack-row wrap">
                <span className="muted-label">{ui.pipeline}</span>
                {dealStages.map((stage) => (
                  <FilterChip
                    key={stage}
                    active={dealStageFilter === stage}
                    onClick={() => setDealStageFilter(stage)}
                    label={stage === 'all' ? ui.all : titleize(stage)}
                  />
                ))}
              </div>
            </section>

            <section className="pipeline-grid">
              {dealStages.slice(1).map((stage) => (
                <Card key={stage} title={titleize(stage)} subtitle={`${filteredDeals.filter((deal) => deal.stage === stage).length} deals`}>
                  <div className="kanban-column">
                    {filteredDeals
                      .filter((deal) => deal.stage === stage)
                      .map((deal) => (
                        <div key={deal.id} className="kanban-card">
                          <div className="stack-row spread">
                            <strong>{deal.id}</strong>
                            <Badge tone={deal.documentsStatus}>{titleize(deal.documentsStatus)}</Badge>
                          </div>
                          <h4>{customerLookup[deal.customerId]?.name}</h4>
                          <p>{propertyLookup[deal.propertyId]?.project}</p>
                          <div className="detail-grid compact-grid">
                            <InfoTile label="Value" value={deal.value} />
                            <InfoTile label="Close" value={deal.expectedClose} />
                            <InfoTile label="Commission" value={deal.commission} />
                            <InfoTile label="Owner" value={userLookup[deal.ownerId]?.name} />
                          </div>
                        </div>
                      ))}
                    {filteredDeals.filter((deal) => deal.stage === stage).length === 0 && (
                      <EmptyState text="No deals in this stage." compact />
                    )}
                  </div>
                </Card>
              ))}
            </section>
          </>
        )

      case 'activities':
        return (
          <section className="content-grid two-thirds">
            <Card title="Timeline history by customer" subtitle={`${activityGroups.length} active timelines`}>
              <div className="timeline-groups">
                {activityGroups.map((group) => (
                  <div key={group.customer.id} className="timeline-group">
                    <div className="timeline-group-header">
                      <div>
                        <h3>{group.customer.name}</h3>
                        <p>
                          {group.customer.preferredArea} • {group.customer.propertyType}
                        </p>
                      </div>
                      <Badge tone={group.customer.status}>{titleize(group.customer.status)}</Badge>
                    </div>
                    <Timeline activities={group.items} customerLookup={customerLookup} hideCustomer />
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Today board" subtitle="Calls, meetings, follow-ups, and visits">
              <div className="today-list">
                {filteredActivities.map((activity) => (
                  <div key={activity.id} className="today-item">
                    <Badge tone={activity.type}>{titleize(activity.type)}</Badge>
                    <div>
                      <strong>{activity.title}</strong>
                      <p>
                        {customerLookup[activity.customerId]?.name} • {activity.date} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
                {filteredActivities.length === 0 && <EmptyState text={ui.noResults} compact />}
              </div>
            </Card>
          </section>
        )

      case 'team':
        return (
          <>
            <section className="content-grid two-thirds">
              <Card title="Target tracking" subtitle="Leader and staff performance">
                <div className="team-list">
                  {visibleTeam.map((member) => (
                    <div key={member.id} className="team-row">
                      <div className="stack-row">
                        <div className="avatar">{userLookup[member.id]?.avatar}</div>
                        <div>
                          <strong>{userLookup[member.id]?.name}</strong>
                          <p>{userLookup[member.id]?.title}</p>
                        </div>
                      </div>
                      <div className="progress-wrap">
                        <div className="progress-labels">
                          <span>{member.target}</span>
                          <strong>{member.achieved}</strong>
                        </div>
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${achievementWidth(member.achieved, member.target)}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="stack-row compact-metrics">
                        <InfoTile label="Deals" value={String(member.deals)} />
                        <InfoTile label="Conversion" value={member.conversion} />
                        <InfoTile label="Activities" value={String(member.activities)} />
                        <InfoTile label="Attendance" value={member.attendance} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Leaderboard" subtitle="By closed and legal-stage value">
                <Leaderboard items={visibleTeam} userLookup={userLookup} />
              </Card>
            </section>
          </>
        )

      case 'reports':
        return (
          <>
            <section className="content-grid two-thirds">
              <Card title="Sales by agent" subtitle="EGP million">
                <HorizontalBars items={reportsSeed.salesByAgent} suffix="M" />
              </Card>
              <Card title="Lead source mix" subtitle="Share of inbound opportunities">
                <HorizontalBars items={reportsSeed.leadSources} suffix="%" />
              </Card>
            </section>

            <section className="content-grid two-thirds">
              <Card title="Conversion funnel" subtitle="From new to won">
                <Funnel items={reportsSeed.conversionFunnel} />
              </Card>
              <Card title="Property demand" subtitle="What buyers ask for most">
                <HorizontalBars items={reportsSeed.propertyDemand} suffix="%" />
              </Card>
            </section>
          </>
        )

      case 'notifications':
        return (
          <section className="content-grid single">
            <Card title={ui.notifications} subtitle={`${visibleNotifications.length} active alerts`}>
              <NotificationList items={visibleNotifications} />
            </Card>
          </section>
        )

      case 'approvals':
        return (
          <section className="content-grid single">
            <Card title={ui.approvals} subtitle={`${visibleApprovals.length} actions waiting`}>
              <ApprovalList items={visibleApprovals} />
            </Card>
          </section>
        )

      case 'settings':
        return (
          <section className="card-grid">
            {settingsPanels.map((panel) => (
              <Card key={panel.title} title={panel.title} subtitle={panel.description}>
                <div className="settings-actions">
                  <span className="muted-label">Configured for Egyptian sales workflows</span>
                  <button type="button" className="ghost-button">
                    Open panel
                  </button>
                </div>
              </Card>
            ))}
          </section>
        )

      default:
        return null
    }
  }
}

function Card({ title, subtitle, actions, children }) {
  return (
    <section className="card glass-card">
      <div className="card-header">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  )
}

function MetricCard({ item, compact = false }) {
  return (
    <article className={`metric-card tone-${item.tone} ${compact ? 'compact' : ''}`}>
      <p>{item.label}</p>
      <strong>{item.value}</strong>
      <span>{item.delta}</span>
    </article>
  )
}

function InfoTile({ label, value }) {
  return (
    <div className="info-tile">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function Badge({ tone = 'default', children }) {
  return <span className={`badge tone-${tone}`}>{children}</span>
}

function FilterChip({ active, onClick, label }) {
  return (
    <button type="button" className={`filter-chip ${active ? 'active' : ''}`} onClick={onClick}>
      {label}
    </button>
  )
}

function Timeline({ activities, customerLookup, hideCustomer = false }) {
  return (
    <div className="timeline">
      {activities.map((activity) => (
        <div key={activity.id} className="timeline-item">
          <div className={`timeline-dot tone-${activity.type}`}></div>
          <div>
            <div className="stack-row wrap">
              <strong>{activity.title}</strong>
              <Badge tone={activity.type}>{titleize(activity.type)}</Badge>
            </div>
            {!hideCustomer && <p>{customerLookup[activity.customerId]?.name}</p>}
            <span>
              {activity.date} • {activity.time}
            </span>
            <p>{activity.detail}</p>
          </div>
        </div>
      ))}
      {activities.length === 0 && <EmptyState text="No activity history yet." compact />}
    </div>
  )
}

function NotificationList({ items, compact = false }) {
  return (
    <div className={`notification-list ${compact ? 'compact' : ''}`}>
      {items.map((item) => (
        <article key={item.id} className="notification-card">
          <div className="stack-row spread">
            <strong>{item.title}</strong>
            <Badge tone={item.tone}>{item.time}</Badge>
          </div>
          <p>{item.detail}</p>
        </article>
      ))}
    </div>
  )
}

function ApprovalList({ items, compact = false }) {
  return (
    <div className={`approval-list ${compact ? 'compact' : ''}`}>
      {items.map((item) => (
        <article key={item.id} className="approval-card">
          <div className="stack-row spread wrap">
            <div>
              <strong>{item.request}</strong>
              <p>{item.subject}</p>
            </div>
            <Badge tone={item.status}>{titleize(item.status)}</Badge>
          </div>
          <div className="approval-footer">
            <span>Requested by {item.requestedBy}</span>
            <span>Due {item.due}</span>
          </div>
          {!compact && (
            <div className="stack-row">
              <button type="button" className="ghost-button">
                Reject
              </button>
              <button type="button" className="primary-button">
                Approve
              </button>
            </div>
          )}
        </article>
      ))}
    </div>
  )
}

function Leaderboard({ items, userLookup }) {
  const ranked = [...items].sort((left, right) => numericValue(right.achieved) - numericValue(left.achieved))

  return (
    <div className="leaderboard">
      {ranked.map((item, index) => (
        <div key={item.id} className="leaderboard-item">
          <div className="stack-row">
            <span className="ranking-pill">{index + 1}</span>
            <div>
              <strong>{userLookup[item.id]?.name}</strong>
              <p>{item.achieved}</p>
            </div>
          </div>
          <div className="leaderboard-track">
            <div className="leaderboard-fill" style={{ width: `${achievementWidth(item.achieved, item.target)}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  )
}

function BarChart({ items, suffix = '' }) {
  const max = Math.max(...items.map((item) => item.value))

  return (
    <div className="bar-chart">
      {items.map((item) => (
        <div key={item.label} className="bar-card">
          <div className="bar-column">
            <div className="bar" style={{ height: `${(item.value / max) * 100}%` }}></div>
          </div>
          <strong>
            {item.value}
            {suffix}
          </strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

function HorizontalBars({ items, suffix = '%' }) {
  const max = Math.max(...items.map((item) => item.value))

  return (
    <div className="horizontal-bars">
      {items.map((item) => (
        <div key={item.label} className="horizontal-row">
          <div className="stack-row spread">
            <span>{item.label}</span>
            <strong>
              {item.value}
              {suffix}
            </strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(item.value / max) * 100}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Funnel({ items }) {
  const max = Math.max(...items.map((item) => item.value))

  return (
    <div className="funnel">
      {items.map((item) => (
        <div key={item.label} className="funnel-step" style={{ width: `${(item.value / max) * 100}%` }}>
          <span>{item.label}</span>
          <strong>{item.value}%</strong>
        </div>
      ))}
    </div>
  )
}

function EmptyState({ text, compact = false }) {
  return <div className={`empty-state ${compact ? 'compact' : ''}`}>{text}</div>
}

function Modal({ title, open, onClose, children }) {
  if (!open) {
    return null
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-shell glass-card" onClick={(event) => event.stopPropagation()}>
        <div className="card-header">
          <div>
            <h3>{title}</h3>
          </div>
          <button type="button" className="ghost-button" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function getRoleDescription(role, language) {
  const copy = {
    en: {
      manager: 'Full visibility across revenue, teams, approvals, reports, and settings.',
      leader: 'Manage assigned team, pipeline, follow-ups, and selected approvals.',
      staff: 'Focus on own leads, customers, tasks, visits, and deals.',
    },
    ar: {
      manager: 'صلاحيات كاملة على المبيعات والفرق والموافقات والتقارير والإعدادات.',
      leader: 'إدارة الفريق المخصص وخط الصفقات والمتابعات وبعض الموافقات.',
      staff: 'الوصول إلى العملاء والمهام والزيارات والصفقات الخاصة بالمستخدم فقط.',
    },
  }

  return copy[language][role]
}

function titleize(value) {
  return value
    .split('-')
    .join(' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function numericValue(value) {
  const normalized = value.replace(/[^\d.]/g, '')
  return Number(normalized)
}

function achievementWidth(achieved, target) {
  const safeTarget = numericValue(target)
  if (!safeTarget) {
    return 0
  }

  return Math.min((numericValue(achieved) / safeTarget) * 100, 100)
}

export default App
