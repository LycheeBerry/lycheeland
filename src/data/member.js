import { useSyncExternalStore } from 'react'

// Pretend membership for the preview: nickname + points live in this browser only.
// Real accounts (Supabase) replace this later; keep the same shape so the UI doesn't change.
const KEY = 'lycheeland:member'
const blank = { nick: null, points: 0, lastDaily: null }
const today = () => new Date().toLocaleDateString('en-CA')

let state = (() => {
  try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return blank }
})()
const subs = new Set()
const set = (next) => {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode: still works for this visit */ }
  subs.forEach((f) => f())
}

export const useMember = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state)

// Logs in (any password works in the preview). Returns the points just earned.
export function logIn(nick) {
  let earned = 0
  if (!state.nick && !state.points) earned += 10 // joining bonus
  if (state.lastDaily !== today()) earned += 1 // daily hello
  set({ ...state, nick: nick.trim() || 'friend', points: state.points + earned, lastDaily: today() })
  return earned
}

export const logOut = () => set({ ...state, nick: null })
