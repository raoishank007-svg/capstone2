/**
 * Mock API Layer
 * Simulates a REST API with in-memory state, latency simulation,
 * and full CRUD operations for members, plans, and attendance.
 */

// ─── Initial Seed Data ────────────────────────────────────────────────────────

const today = new Date()
const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r.toISOString().split('T')[0] }
const subDays = (d, n) => addDays(d, -n)

let members = [
  { id: 'm001', name: 'Arjun Sharma',    email: 'arjun@example.com',  phone: '+91 98100 11111', plan: 'Elite',    joinDate: subDays(today, 180), expiryDate: addDays(today, 45),  status: 'active',  avatar: 'AS', checkInsThisMonth: 18, totalCheckIns: 74 },
  { id: 'm002', name: 'Priya Mehta',     email: 'priya@example.com',  phone: '+91 98200 22222', plan: 'Standard', joinDate: subDays(today, 90),  expiryDate: subDays(today, 3),   status: 'expired', avatar: 'PM', checkInsThisMonth: 0,  totalCheckIns: 31 },
  { id: 'm003', name: 'Rohan Verma',     email: 'rohan@example.com',  phone: '+91 98300 33333', plan: 'Premium',  joinDate: subDays(today, 60),  expiryDate: addDays(today, 20),  status: 'active',  avatar: 'RV', checkInsThisMonth: 12, totalCheckIns: 22 },
  { id: 'm004', name: 'Sneha Kapoor',    email: 'sneha@example.com',  phone: '+91 98400 44444', plan: 'Elite',    joinDate: subDays(today, 30),  expiryDate: addDays(today, 60),  status: 'active',  avatar: 'SK', checkInsThisMonth: 9,  totalCheckIns: 9  },
  { id: 'm005', name: 'Karan Malhotra',  email: 'karan@example.com',  phone: '+91 98500 55555', plan: 'Standard', joinDate: subDays(today, 200), expiryDate: subDays(today, 10),  status: 'expired', avatar: 'KM', checkInsThisMonth: 0,  totalCheckIns: 88 },
  { id: 'm006', name: 'Anjali Singh',    email: 'anjali@example.com', phone: '+91 98600 66666', plan: 'Premium',  joinDate: subDays(today, 10),  expiryDate: addDays(today, 80),  status: 'active',  avatar: 'AS', checkInsThisMonth: 6,  totalCheckIns: 6  },
  { id: 'm007', name: 'Vikram Nair',     email: 'vikram@example.com', phone: '+91 98700 77777', plan: 'Elite',    joinDate: subDays(today, 365), expiryDate: addDays(today, 15),  status: 'active',  avatar: 'VN', checkInsThisMonth: 21, totalCheckIns: 210},
  { id: 'm008', name: 'Meera Pillai',    email: 'meera@example.com',  phone: '+91 98800 88888', plan: 'Standard', joinDate: subDays(today, 5),   expiryDate: addDays(today, 25),  status: 'active',  avatar: 'MP', checkInsThisMonth: 3,  totalCheckIns: 3  },
]

const plans = [
  { id: 'plan-standard', name: 'Standard', price: 999,  duration: 30,  features: ['Gym Access', 'Locker Room', 'Basic Equipment'] },
  { id: 'plan-premium',  name: 'Premium',  price: 1999, duration: 30,  features: ['Everything in Standard', 'Group Classes', 'Swimming Pool', 'Sauna'] },
  { id: 'plan-elite',    name: 'Elite',    price: 3499, duration: 30,  features: ['Everything in Premium', 'Personal Trainer (4x/month)', 'Nutrition Consultation', 'Guest Passes'] },
]

const trafficData = [
  { day: 'Mon', morning: 42, afternoon: 28, evening: 67 },
  { day: 'Tue', morning: 35, afternoon: 31, evening: 58 },
  { day: 'Wed', morning: 50, afternoon: 22, evening: 72 },
  { day: 'Thu', morning: 38, afternoon: 35, evening: 61 },
  { day: 'Fri', morning: 44, afternoon: 40, evening: 55 },
  { day: 'Sat', morning: 65, afternoon: 48, evening: 30 },
  { day: 'Sun', morning: 55, afternoon: 42, evening: 20 },
]

let nextId = 9

// ─── Utility ──────────────────────────────────────────────────────────────────

const delay = (ms = 400) => new Promise(r => setTimeout(r, ms + Math.random() * 200))

const succeed = (data) => ({ ok: true, data })
const fail    = (msg, status = 400) => { const e = new Error(msg); e.status = status; throw e }

// ─── Auth ─────────────────────────────────────────────────────────────────────

const USERS = [
  { id: 'u001', email: 'admin@gymos.com',  password: 'Admin@123', role: 'admin',  name: 'Admin User',   avatar: 'AU' },
  { id: 'u002', email: 'member@gymos.com', password: 'Member@123', role: 'member', name: 'Arjun Sharma', avatar: 'AS', memberId: 'm001' },
]

export const authAPI = {
  login: async ({ email, password }) => {
    await delay(600)
    const user = USERS.find(u => u.email === email && u.password === password)
    if (!user) fail('Invalid email or password', 401)
    const { password: _, ...safeUser } = user
    const token = btoa(`${user.id}:${Date.now()}`)
    return succeed({ user: safeUser, token })
  },
  logout: async () => {
    await delay(200)
    return succeed({ message: 'Logged out' })
  },
}

// ─── Members ──────────────────────────────────────────────────────────────────

export const membersAPI = {
  getAll: async () => {
    await delay()
    return succeed([...members])
  },

  getById: async (id) => {
    await delay()
    const member = members.find(m => m.id === id)
    if (!member) fail(`Member ${id} not found`, 404)
    return succeed({ ...member })
  },

  create: async (data) => {
    await delay(700)
    const newMember = {
      id:                 `m${String(nextId++).padStart(3, '0')}`,
      name:               data.name,
      email:              data.email,
      phone:              data.phone,
      plan:               data.plan,
      joinDate:           today.toISOString().split('T')[0],
      expiryDate:         addDays(today, data.planDuration || 30),
      status:             'active',
      avatar:             data.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
      checkInsThisMonth:  0,
      totalCheckIns:      0,
    }
    members.push(newMember)
    return succeed({ ...newMember })
  },

  update: async (id, data) => {
    await delay(500)
    const idx = members.findIndex(m => m.id === id)
    if (idx === -1) fail(`Member ${id} not found`, 404)
    members[idx] = { ...members[idx], ...data }
    return succeed({ ...members[idx] })
  },

  delete: async (id) => {
    await delay(500)
    const idx = members.findIndex(m => m.id === id)
    if (idx === -1) fail(`Member ${id} not found`, 404)
    members.splice(idx, 1)
    return succeed({ message: `Member ${id} deleted` })
  },

  extendMembership: async (id, extraDays = 30) => {
    await delay(800)
    const idx = members.findIndex(m => m.id === id)
    if (idx === -1) fail(`Member ${id} not found`, 404)
    const member  = members[idx]
    const base    = member.status === 'expired' ? today.toISOString().split('T')[0] : member.expiryDate
    const newDate = addDays(new Date(base), extraDays)
    members[idx]  = { ...member, expiryDate: newDate, status: 'active' }
    return succeed({ ...members[idx] })
  },

  checkIn: async (id) => {
    await delay(300)
    const idx = members.findIndex(m => m.id === id)
    if (idx === -1) fail(`Member ${id} not found`, 404)
    if (members[idx].status === 'expired') fail('Membership expired — cannot check in', 403)
    members[idx] = {
      ...members[idx],
      checkInsThisMonth: members[idx].checkInsThisMonth + 1,
      totalCheckIns:     members[idx].totalCheckIns + 1,
    }
    return succeed({ ...members[idx] })
  },
}

// ─── Plans ────────────────────────────────────────────────────────────────────

export const plansAPI = {
  getAll: async () => {
    await delay(300)
    return succeed([...plans])
  },
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export const analyticsAPI = {
  getTraffic: async () => {
    await delay(400)
    return succeed([...trafficData])
  },

  getSummary: async () => {
    await delay(300)
    const active  = members.filter(m => m.status === 'active').length
    const expired = members.filter(m => m.status === 'expired').length
    const total   = members.length
    const revenue = members
      .filter(m => m.status === 'active')
      .reduce((sum, m) => {
        const plan = plans.find(p => p.name === m.plan)
        return sum + (plan?.price || 0)
      }, 0)
    return succeed({ total, active, expired, revenue, utilizationRate: Math.round((active / total) * 100) })
  },

  getMemberUsage: async () => {
    await delay(300)
    const active  = members.filter(m => m.status === 'active').length
    const expired = members.filter(m => m.status === 'expired').length
    return succeed([
      { name: 'Active',  value: active,  color: '#22c55e' },
      { name: 'Expired', value: expired, color: '#ef4444' },
    ])
  },
}
