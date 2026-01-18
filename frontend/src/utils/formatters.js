import { format, formatDistanceToNow } from 'date-fns'
import { FISH_THRESHOLDS } from '../config/gameConfig'

/**
 * Get CSS class for multiplier coloring - Fishing themed
 */
export function getMultiplierClass(multiplier) {
  if (multiplier === 1) return 'text-red-500'          // Lost the catch
  if (multiplier < 1.5) return 'text-orange-400'       // Small Fry
  if (multiplier < 2) return 'text-yellow-500'         // Minnow
  if (multiplier < 3) return 'text-yellow-400'         // Bass
  if (multiplier < 5) return 'text-lime-400'           // Good Catch
  if (multiplier < 10) return 'text-green-400'         // Trophy Bass
  if (multiplier < 50) return 'text-cyan-400'          // Big Bass
  if (multiplier < 100) return 'text-blue-400'         // Legendary
  return 'text-amber-400'                               // Jackpot Catch
}

/**
 * Get background color class for multiplier
 */
export function getMultiplierColor(multiplier) {
  if (multiplier === 1) return 'bg-red-900/50'
  if (multiplier < 1.5) return 'bg-orange-800/40'
  if (multiplier < 2) return 'bg-yellow-800/40'
  if (multiplier < 3) return 'bg-yellow-800/40'
  if (multiplier < 5) return 'bg-lime-800/40'
  if (multiplier < 10) return 'bg-green-800/40'
  if (multiplier < 50) return 'bg-cyan-800/40'
  if (multiplier < 100) return 'bg-blue-800/40'
  return 'bg-amber-800/40'
}

/**
 * Get fish catch label based on multiplier - Fishing terminology
 */
export function getFishCatchLabel(multiplier) {
  if (multiplier === 1) {
    return { label: 'Lost', icon: '&#10060;', badgeClass: 'bg-red-500/30 text-red-300' }
  }
  if (multiplier < FISH_THRESHOLDS.smallFry) {
    return { label: 'Small Fry', icon: '&#128031;', badgeClass: 'bg-orange-500/30 text-orange-300' }
  }
  if (multiplier < FISH_THRESHOLDS.bass) {
    return { label: 'Bass', icon: '&#128031;', badgeClass: 'bg-yellow-500/30 text-yellow-300' }
  }
  if (multiplier < FISH_THRESHOLDS.goodCatch) {
    return { label: 'Good Catch', icon: '&#128031;', badgeClass: 'bg-lime-500/30 text-lime-300' }
  }
  if (multiplier < FISH_THRESHOLDS.trophy) {
    return { label: 'Trophy Bass', icon: '&#129416;', badgeClass: 'bg-green-500/30 text-green-300' }
  }
  if (multiplier < FISH_THRESHOLDS.bigBass) {
    return { label: 'Big Bass', icon: '&#128011;', badgeClass: 'bg-cyan-500/30 text-cyan-300' }
  }
  if (multiplier < FISH_THRESHOLDS.legendary) {
    return { label: 'Legendary', icon: '&#129416;', badgeClass: 'bg-purple-500/30 text-purple-300' }
  }
  return { label: 'JACKPOT!', icon: '&#127942;', badgeClass: 'bg-amber-500/50 text-amber-200 animate-pulse' }
}

/**
 * Format relative time
 */
export function formatTime(date) {
  if (!date) return ''
  const d = date instanceof Date ? date : new Date(date)
  return formatDistanceToNow(d, { addSuffix: true })
}

/**
 * Format date time
 */
export function formatDateTime(date) {
  if (!date) return ''
  const d = date instanceof Date ? date : new Date(date)
  return format(d, 'MMM d, HH:mm:ss')
}

/**
 * Format number with locale
 */
export function formatNumber(num, decimals = 0) {
  if (num === null || num === undefined) return '...'
  return num.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
}

/**
 * Format percentage
 */
export function formatPercent(num, decimals = 1) {
  if (num === null || num === undefined) return '...'
  return `${num.toFixed(decimals)}%`
}

/**
 * Get RTP comparison message
 */
export function getRTPComparisonMessage(currentRTP = 95.5) {
  const aviatorRTP = 97.0
  const difference = aviatorRTP - currentRTP
  const percentageWorse = ((aviatorRTP - currentRTP) / aviatorRTP * 100).toFixed(1)

  return {
    difference: difference.toFixed(1),
    percentageWorse,
    message: `Big Bass Crash pays ${difference.toFixed(1)}% less than Aviator over time.`
  }
}

/**
 * Calculate expected loss per $100
 */
export function calculateExpectedLoss(rtp, betAmount = 100) {
  const houseEdge = 100 - rtp
  return (betAmount * houseEdge / 100).toFixed(2)
}
