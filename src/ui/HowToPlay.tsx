import { CSI_FACTORS, CSI_FLOOR, CSI_PAR, CSI_TIER_MIN, CSI_TOP } from '../sim/csi'
import { CHARGEBACK_DAYS } from '../sim/chargebacks'
import { CLAIM_EVERY, WARRANTY_DAYS } from '../sim/contracts'
import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { COARSE, useMediaQuery } from '../input/useMediaQuery'
import { TUNING } from '../sim/difficulty'
import { CALL_GAP_DAYS, CALL_MINUTES, MAX_CALLS, THANKS_DAYS } from '../sim/calls'
import {
  DUE_SOON,
  EARLY_CHARGEBACK_DAYS,
  LAPSE_DAYS,
  LOYAL,
  PROSPECT_DAYS,
  SERVICE_INTERVAL,
  TRADE_UP_DAYS,
} from '../sim/clients'
import { FAIR_FI_MARKUP } from '../sim/fi'
import { FLOOR_PLAN_DAILY_RATE, FLOOR_PLAN_LIMIT } from '../sim/floorPlan'
import { APPRAISE_SECONDS } from '../sim/interactables'
import { MAX_MARKUP } from '../sim/lenders'
import {
  AREA_LABELS,
  IMPROVEMENT_IDS,
  IMPROVEMENTS,
  type ImprovementArea,
} from '../sim/improvements'
import { CLOSEOUT_REBATE, EVENTS } from '../sim/events'
import { CHANNEL_IDS, CHANNELS } from '../sim/marketing'
import { DAILY_DEPRECIATION, STALE_DAYS, USED_MARKUP } from '../sim/usedCars'
import { DING_PENALTY } from '../sim/cleanliness'
import { DING_BASE, DRIVE_DIRT, DRIVE_MILES } from '../sim/testDrive'
import { WALK_IN_CHANCE } from '../sim/pedestrians'
import { INCENTIVE_DISCOUNT } from '../sim/ordering'
import { AUCTION_RANK, BUYER_FEE, INSPECT_FEE, WHOLESALE_FACTOR } from '../sim/auction'
import { AUTO_WHOLESALE_DAYS, MAX_CONSIGNED, RUN_FEE, SELLER_FEE } from '../sim/wholesale'
import { AUCTION_START } from '../sim/bidding'
import { FIRST_THEFT_DAY } from '../sim/nazma'
import {
  BLITZ_CUT,
  BUST_REPUTATION,
  BUST_SHARE,
  BUST_TRAFFIC,
  BUST_WEEKS,
  CLOSED_DAYS,
  MAX_SHARE,
  OPENING_RANK,
  PRICE_WAR_UNDERCUT,
  RIVAL_NAMES,
} from '../sim/rival'
import { QUOTE_TOLERANCE } from '../sim/negotiation'
import { ownerBonus } from '../sim/owner'
import {
  HOLDBACK_FLOOR,
  HOLDBACK_RATE,
  HOLDBACK_STRETCH,
  HOLDBACK_STRETCH_AT,
  QUOTA_RANGE,
} from '../sim/quota'
import { rankById, rankGross, RANKS } from '../sim/progression'
import { EXPANSION_IDS, EXPANSIONS } from '../sim/expansions'
import {
  COMEBACK_DELAY,
  GARAGE_BAYS,
  GARAGE_EXPANSION,
  JOBS,
  OVERTIME_HOURLY,
  RATE_IDS,
  RATE_LEVELS,
  RECON_MAX,
  RECON_STEP,
  WARRANTY_HOURLY,
} from '../sim/service'
import { dayOrdinal, RECALL_FIRST, RECALL_LAST, RECALL_RESPONSE } from '../sim/recalls'
import { MODEL_TIER, TIER_PERKS, TIERS, tierName } from '../sim/franchise'
import { carName } from '../sim/interactables'
import type { CarModel } from '../sim/layout'
import { MAX_DAILY_CHANGE, REPUTATION_POINTS } from '../sim/reputation'
import { FEE_REFER, MAX_FRIENDS, REFER_MIN, REFER_WINDOW } from '../sim/referrals'
import { APPRECIATION_COST, BOOK_AHEAD, COST_PER_GUEST } from '../sim/appreciation'
import {
  FI_COMMISSION,
  FINANCE_FEE,
  MIN_COMMISSION,
  MIN_RETENTION_RAISE,
  RETENTION_RAISE,
  ROLE_LIMITS,
  roleLimits,
  SALES_COMMISSION,
} from '../sim/staff'
import {
  ADVANCED_FEE,
  MENTOR_XP,
  RAISE_ASK_DAYS,
  SENIOR_DAYS,
  SENIOR_MORALE,
  SENIOR_PERKS,
  SENIOR_RAISE,
  SENIOR_TITLES,
  TRAINING_FEES,
  EOTM_BONUS,
} from '../sim/growth'
import {
  EOTM_MORALE,
  EOTM_TEAM_MORALE,
  FATIGUE_DAYS,
  HUDDLE_LATEST,
  HUDDLE_MORALE,
  LOW_MORALE,
  MAX_DAILY_MORALE,
  NOTICE_DAYS,
  PRAISE_GAP,
  PRAISE_MORALE,
  QUIT_WARN_DAYS,
} from '../sim/morale'
import { formatTime } from '../sim/clock'
import { HUDDLE_MINUTES } from '../sim/interactables'
import { BREAK_MINUTES, BUYER_LEAVE, MAX_ON_BREAK } from '../sim/staffAi'
import { MAX_POINTS, RECENT_DAYS } from '../sim/stats'
import { TUTORIAL_IDS, TUTORIALS, wordingFor } from '../sim/tutorials'
import { levelTuning, useGame, type GuideTab } from '../state/store'
import { CONTROLS, TOUCH_CONTROLS } from './controls'
import { formatMoney } from './format'
import { effectLabel } from './improvementText'

const TABS: [GuideTab, string][] = [
  ['basics', 'Basics'],
  ['selling', 'Selling'],
  ['business', 'Business'],
  ['people', 'People'],
  ['controls', 'Controls'],
  ['tutorials', 'Tutorials'],
]

/** What every tab needs to word itself for mouse or touch. */
interface TabProps {
  touch: boolean
  /** "Click" or "Tap". */
  click: string
}

/** "press I or click Office" / "tap Office": how to open the office computer on a tab. */
function OfficeKey({ touch, keyName }: { touch: boolean; keyName: string }) {
  return touch ? (
    <>tap Office</>
  ) : (
    <>
      press <kbd>{keyName}</kbd> or click Office
    </>
  )
}

/** "40%" for a factor of 0.6. */
const percentOff = (factor: number) => `${Math.round((1 - factor) * 100)}%`
/** "50%" for a factor of 1.5. */
const percentOn = (factor: number) => `${Math.round((factor - 1) * 100)}%`

function BasicsTab({ touch, click }: TabProps) {
  const { startingCash } = useGame(levelTuning)
  return (
    <>
      <section>
        <h3>The goal</h3>
        <p>
          Sell cars, build a loyal client base and grow your cash. You start with{' '}
          {formatMoney(startingCash)} and a lot full of cars.
        </p>
        <p>
          A new game asks for your dealership&apos;s name, which goes up on the sign out front. It
          stays for that game.
        </p>
      </section>
      <section>
        <h3>Difficulty</h3>
        <p>
          Pick <b>Easy</b>, <b>Medium</b> or <b>Hard</b> when you start a new game; it stays for
          that game. Medium starts you with {formatMoney(TUNING.medium.startingCash)}.
        </p>
        <p>
          <b>Easy</b> starts with {formatMoney(TUNING.easy.startingCash)}, cars cost{' '}
          {percentOff(TUNING.easy.invoice)} less to order and floor plan interest is{' '}
          {percentOff(TUNING.easy.interest)} lower. About {percentOn(TUNING.easy.traffic)} more
          customers come in, they wait longer and are readier to buy. Nazma turns up less often and
          not before day {TUNING.easy.firstNazmaDay}, the quota is {percentOff(TUNING.easy.quota)}{' '}
          lower, the owner pays {formatMoney(ownerBonus(TUNING.easy.ownerBonus))} for a goal met and
          unhappy customers cost less reputation. Sellers hope for a little less, buyers expect a
          little less for their trade-ins, and your estimates of a used car&apos;s value are closer.
        </p>
        <p>
          Easy also helps you learn. While you haggle, a chip shows how warm the customer (or a
          seller) is to the numbers on the steppers, after any trade-in: <b>hot</b> (likely to take
          it), <b>warm</b> (they&apos;ll talk) or <b>cold</b> (likely to walk), and on a test drive
          the best talking point is marked. The first time a day ends in the red, the bank tops your
          cash back up to $0; it only does this once. And tips pop up the first time things happen,
          such as a counter-offer, a dirty car or a visit from Nazma.
        </p>
        <p>
          <b>Hard</b> starts with {formatMoney(TUNING.hard.startingCash)}, cars cost{' '}
          {percentOn(TUNING.hard.invoice)} more and interest is {percentOn(TUNING.hard.interest)}{' '}
          higher. About {percentOff(TUNING.hard.traffic)} fewer customers come in, they run out of
          patience sooner, want a bigger discount and are slower to say yes. Nazma comes more often
          from day {TUNING.hard.firstNazmaDay} and steals and poaches more, the quota is{' '}
          {percentOn(TUNING.hard.quota)} higher, the owner pays only{' '}
          {formatMoney(ownerBonus(TUNING.hard.ownerBonus))} and reputation is harder to win and
          easier to lose. Sellers want more for their cars, buyers want more for their trade-ins,
          and your estimates are rougher.
        </p>
        <p>
          Dealer ranks need {percentOff(TUNING.easy.rankScale)} less lifetime gross on Easy and{' '}
          {percentOn(TUNING.hard.rankScale)} more on Hard. On Easy a month has to fall under{' '}
          {Math.round((HOLDBACK_FLOOR - TUNING.easy.franchiseSlack) * 100)}% of the quota, not{' '}
          {Math.round(HOLDBACK_FLOOR * 100)}%, to cost you a franchise tier. Nazma&apos;s rival lot
          opens {percentOff(TUNING.easy.rivalStrength)} weaker and undercuts you{' '}
          {percentOff(TUNING.easy.rivalUndercut)} less on Easy, and opens{' '}
          {percentOn(TUNING.hard.rivalStrength)} stronger and undercuts{' '}
          {percentOn(TUNING.hard.rivalUndercut)} more on Hard. After going bust he stays shut{' '}
          {percentOn(TUNING.easy.rivalComeback)} longer on Easy and{' '}
          {percentOff(TUNING.hard.rivalComeback)} shorter on Hard. At the dealer auction the other
          dealers bid {percentOff(TUNING.easy.auctionHeat)} less and the sheet&apos;s grades are
          closer to the truth on Easy; on Hard they bid {percentOn(TUNING.hard.auctionHeat)} more
          and the grades are further off.
        </p>
      </section>
      <section>
        <h3>The day</h3>
        <p>
          Doors open at 9:00 and close at 18:00. Customers browse, then wait for help and lose
          patience if nobody comes. Some are passers-by off the sidewalk, and some drive in and park
          in the three customer spaces by the showroom; they walk back to their car to leave. Some
          drivers come to sell you their car instead, and some bring one to trade in (see{' '}
          <b>Selling</b>). Each day ends with a summary, and your progress is saved then.
        </p>
        <p>
          Small wins along the way earn <b>achievements</b>: a car sold at full sticker, Nazma run
          off the lot, a month that meets the quota and more, with a few kept secret. Each pops up
          with a 🏆 and a chime as you earn it, and those the end of a day earns are listed in the
          day summary. They&apos;re a record only, the same on every level, and each game keeps its
          own: the office computer&apos;s <b>Stats</b> tab (P) lists them under <b>Achievements</b>,
          with a medal for the level you earned each on. <b>Trophies</b> on the title screen keeps
          every achievement earned on this device across games, at the hardest level, with your
          best-ever records; a new game doesn&apos;t clear it.
        </p>
        <p>
          <b>Walkthroughs</b> help as features open up: a card says what&apos;s new and pauses the
          game. <b>Walk me through it</b> points out each step (a ring around a button, an arrow
          over something in the world) and moves on as you do it, while the game runs; skip a step
          or stop at any time. <b>Later</b> keeps it in the <b>Tutorials</b> tab here, where every
          walkthrough you&apos;ve unlocked can be replayed. A new game starts with three: your first
          sale, your first evening&apos;s summary, and ordering stock and hiring on day two. More
          come up the first time you meet something new: a car to appraise, a shopper who wants a
          test drive, a financed buyer at the F&amp;I menu and your first client in the book, and on
          day four, marketing and upgrades. As the dealership grows there are walkthroughs for Main
          Street, Nazma&apos;s lot, the garage, the showroom wing, your first raise request and the
          month&apos;s end. One about the deal in hand comes up mid-deal; Easy&apos;s tips
          don&apos;t repeat what a walkthrough has shown. They&apos;re on for Easy and Medium and
          off on Hard unless you choose otherwise at New game, and the sound and settings panel
          turns them on or off for the game. A game saved before walkthroughs gets one card listing
          those it has already unlocked, kept for the Tutorials tab.
        </p>
        <p>
          The game keeps changing. <b>What&apos;s new</b> on the title screen lists the recent
          updates, and it opens by itself when you come back to a game saved before them.
        </p>
      </section>
      <section>
        <h3>The week</h3>
        <p>
          The top bar shows the date: weeks run Monday to Sunday and every month has four of them.
          You&apos;re open every day, but weekends are busiest: Saturday brings about twice
          Sunday&apos;s visitors and passers-by, and early in the week is quiet. The <b>Calendar</b>{' '}
          tab on the office computer (<OfficeKey touch={touch} keyName="C" />) shows this week and
          next, so you can stock up and book ads ahead of the rush.
        </p>
      </section>
      <section>
        <h3>Weather</h3>
        <p>
          The icon next to the date is today&apos;s weather. Rain keeps about 40% of visitors and
          passers-by away, leaves the lot cars much dirtier overnight, and customers left waiting
          out on the lot lose patience faster; heat wears them down too. Cars in the showroom stay
          dry, and a lot porter pays off in a wet spell. The Calendar tab forecasts the next three
          days, and it&apos;s usually right.
        </p>
      </section>
      <section>
        <h3>Making a sale</h3>
        <p>
          {click} a customer to <b>Greet</b> them, name a price for the car they like, and if they
          accept, <b>Close deal</b> at your desk: it&apos;s on the showroom floor by the office
          door, and the office desk works too. Walking away or {touch ? '✕' : 'Esc'} ends the
          conversation.
        </p>
        <p>
          Haggle in the customer panel: open with <b>Ask MSRP</b> or a little off, or set any price
          with − and +. Ask more than they hoped and they counter (a <b>$?</b> over their head);
          then <b>Hold</b>, <b>Split the difference</b> or <b>Accept</b>. Hold firm too long and
          they may walk, and after a few rounds they&apos;ll only reluctantly pay over their hope.
          The panel shows your margin at each price, in red below cost.
        </p>
        <p>
          Every car shows its MSRP and <i>your cost</i>; the difference is your gross profit. The
          day summary adds up revenue, cost and gross, then takes off wages, commissions and floor
          plan interest for the net.
        </p>
        <p>
          Clean cars sell better. Cars gather dust overnight (faster on the lot) and each time a
          customer looks one over. Inspect a car to see how clean it is, and {click.toLowerCase()}{' '}
          it to <b>Wash car</b>.
        </p>
      </section>
    </>
  )
}

function SellingTab({ touch, click }: TabProps) {
  return (
    <>
      <section>
        <h3>Customers</h3>
        <p>
          Greeting a customer tells you what kind they are. Someone <i>just looking</i> browses a
          lot and rarely buys. Someone who <i>knows what they want</i> heads for one car, won&apos;t
          wait long, and usually says yes. Customers <i>watching every dollar</i> have a tight
          budget, and couples take their time over each car.
        </p>
        <p>
          Bargain hunters want the most off and haggle longest. Decisive buyers want only a little
          off and won&apos;t haggle for long, and neither will someone just looking.
        </p>
        <p>
          Greeting also tells you how they&apos;d pay: in cash, or financing with a credit tier from
          A (best) to D and the share they&apos;d put down. Bargain hunters and used-car shoppers
          tend to have weaker credit.
        </p>
      </section>
      <section>
        <h3>Test drives</h3>
        <p>
          Some shoppers want to drive the car first: a key (🔑) over their head. While you&apos;re
          talking, <b>Test drive</b> in the customer panel (or the customer&apos;s menu) walks you
          both to the car, and you ride along while they drive it out of the gate and down the road.
          A showroom car stays on its platform, so they drive one of the same model off the lot;
          with none there, the button says why.
        </p>
        <p>
          A drive takes 20–35 game minutes, shown by a bar at the top. You&apos;re off the floor
          until it&apos;s back, and the car can&apos;t be looked at or sold while it&apos;s out.{' '}
          <b>Head back</b> ({touch ? '✕' : '✕ or Esc'}) turns round early, for a smaller lift. Back
          on the lot they&apos;re keener to buy and hope for less off, more so in a clean car (or a
          used one in good shape). Name a price to someone who wanted a drive without giving them
          one and they&apos;re less keen, and they leave less happy. A drive takes you off the floor
          for a while, so with customers waiting, a salesperson is often the better driver.
        </p>
        <p>
          Twice on each drive you get three <b>talking points</b> to choose from (
          {touch ? 'tap one' : 'click one or press 1–3'}). A topic the buyer cares about that the
          car is good at goes down best: a couple likes safety and room, a bargain hunter economy, a
          tire-kicker the fun stuff; a truck is roomy and strong, a sedan comfortable and thrifty, a
          sports car quick and nimble. One or the other is fine, neither falls flat, and a prompt
          left alone counts as so-so. How they took it shows under the drive bar, and on Easy the
          best topic is marked.
        </p>
      </section>
      <section>
        <h3>The F&amp;I menu</h3>
        <p>
          Once the paperwork is signed, the F&amp;I menu opens at the desk. For a buyer who
          finances, pick a lender: each lends to some credit tiers, some want a down payment, and
          the ones that won&apos;t take them are greyed out with why. Add up to {MAX_MARKUP} points
          of markup to the lender&apos;s rate and the lender pays you a reserve for it. If nobody
          will lend, ask for more down if their budget allows, or let them go.
        </p>
        <p>
          Then present products one at a time, each at a price you set: an extended warranty, GAP
          cover (loans only), paint and fabric protection, and tyre and wheel cover. They answer at
          once. A lower price helps, and families like warranties while bargain hunters say no.
          Every product you present and every point of markup adds <i>pressure</i>, which makes each
          later yes less likely. A product they turned down can be presented again for less. The
          loan is settled once the first product is presented. <b>Sign the contracts</b> to finish:
          the reserve and the products&apos; margin are your F&amp;I gross, in the day summary
          beside the gross on the car.
        </p>
        <p>
          With a finance manager on shift you can still close at your own desk and run the menu
          yourself. They earn nothing on those deals. Hand a buyer off at the office desk and they
          run the menu for you (see <b>Staff</b>). A salesperson closing at their own desk arranges
          the loan at the lender&apos;s rate, with no markup and no products, and sends a buyer no
          lender will take over to finance (or home, with nobody there).
        </p>
        <p>
          An extended warranty is a contract for {WARRANTY_DAYS} days. With a service garage, a
          covered car comes in for a repair about every {CLAIM_EVERY} days: check it in like any
          other, the client pays nothing and the warranty company pays for the work (book time at{' '}
          {formatMoney(WARRANTY_HOURLY)} an hour, the parts at cost). Clients with a warranty say
          yes to extra work more often.
        </p>
        <p>
          A deal sold hard can come back. {CHARGEBACK_DAYS.min} to {CHARGEBACK_DAYS.max} days after
          the sale, a product the buyer cancels, or a loan they pay off or refinance, is a{' '}
          <i>chargeback</i>: you give back what it made. Pressure, a markup over a point and weak
          credit (tiers C and D) all make one likelier. The morning notice tells you when one lands.
        </p>
        <p>
          The menu counts toward how happy the buyer leaves. A fair one, a loan or a product or two
          at no more than {FAIR_FI_MARKUP} point of markup, adds a little to their visit score. Each
          markup point over that, and each product turned down past the second, takes points off. A
          client charged back within {EARLY_CHARGEBACK_DAYS} days of buying comes in sour on their
          next visit. Cash buyers take products less often than buyers who finance.
        </p>
        <p>
          Someone <i>after a good used car</i> has about half a new car&apos;s budget, is open to
          more body types, mostly looks at used cars and haggles hard. While you have no used car
          for sale only a few come in, and the summary counts them as missed. Regulars and bargain
          hunters look at used cars now and then too.
        </p>
      </section>
      <section>
        <h3>Buying used cars</h3>
        <p>
          Some drivers come to <i>sell</i> their car for cash, and wait by it in customer parking.{' '}
          {click} the car to <b>Appraise</b> it: you look it over for {APPRAISE_SECONDS} seconds and
          get a much closer idea of what it&apos;s worth than a glance gives. Then{' '}
          {click.toLowerCase()} the seller to <b>Make offer</b>.
        </p>
        <p>
          The haggle runs the other way round: open under your estimate, and if they want more they
          name their price; <b>Hold</b>, <b>Split the difference</b> or <b>Accept</b>. A lowball may
          insult them into leaving. The panel shows your margin against your estimate. Salespeople
          buy from sellers too when there&apos;s room, never paying over their own appraisal.
        </p>
        <p>
          Buying needs a free lot space and the cash, paid on the spot. The car stays in customer
          parking until closing, then goes on the lot as a used car costing what you paid. The
          summary lists what you bought and what each car was really worth; the spend is stock, not
          an expense, so it isn&apos;t taken off the day&apos;s net.
        </p>
      </section>
      <section>
        <h3>Selling used cars</h3>
        <p>
          A used car&apos;s sticker is set when it comes in, about {Math.round(USED_MARKUP * 100)}%
          over what it&apos;s worth, but it loses about {(DAILY_DEPRECIATION * 100).toFixed(1)}% of
          its value every day it sits. Buyers judge its price against what it&apos;s worth today,
          not the sticker, so the longer it sits the less they&apos;ll pay. Its condition counts
          too: a car in good shape is easier to sell, a worn one harder.
        </p>
        <p>
          Once you have a service garage and a mechanic, {click.toLowerCase()} a worn used car and
          choose <b>Recondition</b>, or use the <b>Service</b> tab. You pay for the parts (
          {formatMoney(JOBS.recon.parts.min)}–{formatMoney(JOBS.recon.parts.max)}) and the car
          leaves the lot for a bay. It comes back {Math.round(RECON_STEP * 100)} points better (up
          to {Math.round(RECON_MAX * 100)}%), washed and on sale at what it&apos;s worth now, with
          the parts on its cost. It pays best on the roughest cars.
        </p>
        <p>
          The stock panel shows each used car&apos;s days in stock and today&apos;s value, and flags
          it <b>Stale</b> after {STALE_DAYS} days. The summary splits gross profit between new and
          used cars, so you can see what your used stock really makes.
        </p>
      </section>
      <section>
        <h3>Trade-ins</h3>
        <p>
          Some drivers who come to buy want to trade their car in. The customer panel shows it and
          your estimate, and you can {click.toLowerCase()} their parked car to <b>Appraise</b> it
          too. The haggle then has two numbers: the price, and the <i>allowance</i> you give for
          their car, set with its own − and +. They judge what they&apos;d pay after the trade, so
          their counters are in those terms. An allowance far under what they hoped for offends them
          and wastes a round; a generous allowance with a firm price pleases regulars and couples
          most.
        </p>
        <p>
          When the deal is signed you take the price less the allowance, and their car goes on the
          lot at closing, costing the allowance. Over-allowing isn&apos;t a loss on the day: it
          shows up as a thin gross when that used car sells. With no free lot space you can&apos;t
          take the trade, and they&apos;re less likely to buy. Salespeople set allowances by their
          skill: green ones give buyers what they ask, seasoned ones start low and stay under their
          appraisal. The summary&apos;s seller table shows how far over or under value each one
          allowed.
        </p>
      </section>
      <section>
        <h3>Shoppers with his price</h3>
        <p>
          While Nazma&apos;s lot across the road is open, some shoppers have been there first. The
          customer panel shows his price on the new model they want (&ldquo;{RIVAL_NAMES[0]} quoted
          &hellip;&rdquo;). Ask more than {Math.round(QUOTE_TOLERANCE * 100)}% over it and they may
          walk out to him; ask his price or less and they&apos;re more likely to say yes.{' '}
          <b>Match his price</b> under the price stepper sets your ask to his quote.
        </p>
        <p>
          Each one who walks out to him makes him stronger, and each one you sell to at his price
          weakens him. Salespeople match him too: seasoned ones only while the sale still makes a
          profit, green ones whenever his price is over the car&apos;s cost.
        </p>
      </section>
      <section>
        <h3>Clients</h3>
        <p>
          Everyone who buys goes in your client book. So does a shopper you or your staff talked to
          who left without buying: they stay as a prospect for {PROSPECT_DAYS} days. Sellers,
          service clients and anyone nobody greeted aren&apos;t kept.
        </p>
        <p>
          Each visit is scored out of 100. Waiting long, haggling many rounds, paying more than they
          hoped, a dirty car, a low trade-in offer, a pushy F&amp;I menu or a test drive they asked
          for and never had take points off; quick service, a good price, a clean car, a fair
          trade-in, fair finance and a test drive they loved add them. The score is blended into how
          happy they are with you, so one bad visit hurts without wiping out the good ones.
        </p>
        <p>
          The <b>Clients</b> tab on the office computer (<OfficeKey touch={touch} keyName="L" />)
          lists the book: how happy each person is, their car or what they were after, and why their
          last visit scored as it did. When someone from the book comes back, a ★ shows over them
          while they wait, and their panel says how it went last time.
        </p>
        <p>
          Follow up from the <b>desk phone</b> in the office: {click.toLowerCase()} it and choose{' '}
          <b>Call a client</b> to call the top of your list, or press <b>Call</b> by someone in the
          Clients tab. A call takes about {CALL_MINUTES} game minutes, and walking off hangs up.
          Thank a buyer in their first {THANKS_DAYS} days and they&apos;re happier with you. Call a
          prospect back, or check on an unhappy client, and they may book an appointment for
          tomorrow. A prospect who comes back is ready to deal, hoping to pay about what they last
          offered. Some don&apos;t pick up: try again tomorrow. Anyone who answered isn&apos;t
          called again for {CALL_GAP_DAYS} days, and calling more than {MAX_CALLS} times between
          visits annoys them.
        </p>
        <p>
          The morning notice and the Calendar tab list the day&apos;s appointments. Most turn up, by
          car if there&apos;s a space. Keep them waiting and it costs twice as much as a
          walk-in&apos;s wait.
        </p>
        <p>
          A buyer is due to trade up {TRADE_UP_DAYS.min} to {TRADE_UP_DAYS.max} days after their
          purchase (the Clients tab&apos;s Due filter lists them). Once due, they may come in on
          their own any day, the likelier the happier they are, and a call invites them in with much
          better odds than waiting. They drive in with the car you sold them, a few years older by
          then, to trade, and shop the same model or the next size up. With no parking space free
          they come on foot without it. Not back within {LAPSE_DAYS} days of falling due, they buy
          elsewhere.
        </p>
        <p>
          A happy client is keener to say yes and hopes for less off; an unhappy one is warier. With
          a loyalty discount on (see the Business tab), a returning client is priced from the
          loyalty price instead of the sticker: their panel shows it, and asks top out there.
        </p>
        <p>
          Happy clients (satisfaction {REFER_MIN} or more) send friends in for {REFER_WINDOW} days
          after they buy, up to {MAX_FRIENDS} each: more of them with a good reputation, a referral
          fee (see the Business tab) or after a thank-you call. A friend&apos;s panel says who sent
          them. If they buy, the client is happier with you and the friend joins the book too.
        </p>
        <p>
          Once you have a service garage, clients bring the car you sold them in for service about
          every {SERVICE_INTERVAL} days, by name. A job done on time leaves them happier and keeps
          their car in better shape for its trade-in; a late one, a comeback or being turned away
          costs. A client waiting in the garage who&apos;s due to trade up within {DUE_SOON} days
          can be pitched: {click.toLowerCase()} them and choose <b>Pitch a trade-up</b>. If
          they&apos;re keen, they come back tomorrow to trade in the car you just serviced.
        </p>
        <p>
          While {RIVAL_NAMES[0]} is open across the road, clients who drift away (and unhappy
          prospects) may buy from him instead: the Clients tab shows them as at his lot. Call them
          and you may win them back as a prospect. Clients at {LOYAL} or more satisfaction are loyal
          and come straight to you without his price.
        </p>
      </section>
      <section>
        <h3>Reputation</h3>
        <p>
          The ♥ meter in the top bar, 0 to 100, moves once a day at closing: each buyer adds{' '}
          {REPUTATION_POINTS.sale}, each customer who walks out unhappy takes off{' '}
          {-REPUTATION_POINTS.refused}, each who gives up waiting {-REPUTATION_POINTS.impatient},
          and each who can&apos;t find the kind of car they want {-REPUTATION_POINTS.missed}.
          Customers still on the lot at closing don&apos;t count, and a day moves it at most{' '}
          {MAX_DAILY_CHANGE} either way.
        </p>
        <p>
          A good name brings more visitors, has happy clients send more friends your way (half as
          many at 0, half as many again at 100) and makes every ad bring more. A poor one means
          fewer visitors and weaker ads.
        </p>
      </section>
    </>
  )
}

function BusinessTab({ touch, click }: TabProps) {
  const { interest, rankScale } = useGame(levelTuning)
  return (
    <>
      <p className="how-lead">
        Stock, ads, upgrades, the calendar, the garage, your clients and your stats are all on the
        office computer: {click.toLowerCase()} the screen on your desk and choose <b>Office</b>, or{' '}
        <OfficeKey touch={touch} keyName="I" />, and pick a tab.
      </p>
      <section>
        <h3>Loyalty discount</h3>
        <p>
          The Clients tab sets a loyalty discount for returning clients: none, 2% or 4% off the
          sticker. Every sale to them earns that much less, but a client due to trade up comes back
          more often (a fifth more at 2%, two fifths at 4%) and leaves a little happier. A 2%
          discount about pays for itself; 4% needs a big book.
        </p>
      </section>
      <section>
        <h3>Referral fee</h3>
        <p>
          The Clients tab also sets a referral fee: none, $100 or $250, paid to a client when a
          friend they sent buys. It comes off the day&apos;s net, and clients send{' '}
          {Math.round((FEE_REFER[100] - 1) * 100)}% more friends at $100 and{' '}
          {Math.round((FEE_REFER[250] - 1) * 100)}% more at $250.
        </p>
      </section>
      <section>
        <h3>Client appreciation day</h3>
        <p>
          Book a cookout for your clients in the Calendar tab, {BOOK_AHEAD.min} to {BOOK_AHEAD.max}{' '}
          days ahead and once a month. It costs {formatMoney(APPRECIATION_COST)} plus{' '}
          {formatMoney(COST_PER_GUEST)} for each client invited, paid when you book. Every client
          who isn&apos;t unhappy is invited; the happier they are the likelier they come, and rain
          keeps some away. Guests turn up over lunch, each a little happier for being asked, and
          those due to trade up within a week come ready to. Some bring a friend, and a few more
          passers-by wander in. A guest nobody gets to just eats and goes home: it doesn&apos;t
          count as a walk-out.
        </p>
      </section>
      <section>
        <h3>Buying stock</h3>
        <p>
          Sold cars leave empty spaces. Order new ones on the <b>Stock</b> tab; they&apos;re
          delivered the next morning, showroom platforms first, then the lot. You can cancel an
          order until the day ends. One model each day is on incentive,{' '}
          {Math.round(INCENTIVE_DISCOUNT * 100)}% off its invoice, and in the last three days of
          each month the manufacturer clears out one model at {Math.round(CLOSEOUT_REBATE * 100)}%
          off (both, if it&apos;s on incentive too).
        </p>
        <p>
          Pay in <b>cash</b>, or put the car on the <b>floor plan</b>: the bank pays for it (up to{' '}
          {formatMoney(FLOOR_PLAN_LIMIT)} at once) and you pay{' '}
          {(FLOOR_PLAN_DAILY_RATE * interest * 100).toFixed(2).replace(/0$/, '')}% of its cost in
          interest each day it sits. When it sells, the bank takes its cost out of the price.{' '}
          <b>Pay off</b> a car from cash to stop the interest.
        </p>
        <p>
          Customers who can&apos;t find the kind of car they want are counted as <i>missed</i> in
          the summary and the stock panel. Order what people ask for.
        </p>
      </section>
      <section>
        <h3>The dealer auction</h3>
        <p>
          Once you reach {rankById(AUCTION_RANK).name}, the trade&apos;s dealer auction is open to
          you. It&apos;s held every Wednesday (marked on the <b>Calendar</b> tab), and its run list
          goes up on the <b>Auction</b> tab on the Monday before: each used car with its grade
          (Good, Fair, Worn or Rough), its miles and an estimate of what it&apos;ll go for. The
          trade pays about {Math.round(WHOLESALE_FACTOR * 100)}% of what a car would fetch on your
          lot, since it still has to be retailed. A car won costs its price plus the buyer fee (
          {formatMoney(BUYER_FEE.flat)} and {Math.round(BUYER_FEE.share * 100)}% of the price), is
          paid in cash, needs a free lot space and goes on the lot the next morning.
        </p>
        <p>
          The run starts at {formatTime(AUCTION_START)} on auction day. Lots come up one at a time
          and the other dealers bid the price up. <b>Bid</b> raises to the next increment; while
          nobody raises, the auctioneer goes once, twice, and sells to the high bidder. <b>Pass</b>{' '}
          lets the dealers bid a lot out among themselves and moves on. The game doesn&apos;t stop
          while you bid, so keep an eye on the floor: the 🔨 chip in the top bar shows the run and
          opens the tab. Afterwards the tab lists what every lot sold for, a guide to next
          week&apos;s prices.
        </p>
        <p>
          The sheet&apos;s grade leans kind: about one car in five is really a step worse, and
          nobody at the sale knows which. <b>Inspect</b> a lot on the run list (
          {formatMoney(INSPECT_FEE)}, any time until it comes up) for a closer grade (marked ✓) and
          a tighter estimate. A car goes on your lot as it really is, and the next morning tells you
          about any that came in worse than the grade you bought it on. With a garage and the{' '}
          <b>Service</b> tab&apos;s send-to-the-shop box ticked, auction cars go to the shop the
          morning after, like any used car you take in.
        </p>
        <p>
          With a <b>used-car manager</b> (see the People tab), each lot on the run list gets a{' '}
          <b>Max bid</b>: they bid it for you at the auction, so you don&apos;t have to watch the
          run. Bidding yourself still goes higher than the max.
        </p>
        <p>
          <b>Wholesale</b> is the way out for a used car you&apos;d rather not keep. Click it and
          pick Wholesale (or use the button in the Stock tab, where a car you bought today can go
          straight to the auction too). Up to {MAX_CONSIGNED} cars a week go; each stays for sale
          until auction morning, then runs after the list, badged Yours. You can&apos;t bid on your
          own car: it goes to the highest dealer, and you get the price less the seller fee (
          {formatMoney(SELLER_FEE.flat)} and {(SELLER_FEE.share * 100).toFixed(1)}% of the price).
          Set a <b>floor</b> on the Auction tab and it won&apos;t sell under it: it comes back the
          next morning, less a {formatMoney(RUN_FEE)} run fee. What it made over (or under) its cost
          counts in the day&apos;s gross. Your used-car manager suggests stale cars, and with{' '}
          <b>Auto-wholesale</b> ticked sends those held {AUTO_WHOLESALE_DAYS}+ days on their own the
          morning before each auction.
        </p>
        <p>
          Now and then the dealers are cool on a lot, and it can go well under its estimate: worth
          watching the run for.
        </p>
      </section>
      <section>
        <h3>Progress</h3>
        <p>
          Your dealership climbs through five ranks: {RANKS.map((r) => r.name).join(', ')}. Each one
          needs a lifetime gross profit (what your cars sold for, less what they cost you) and a
          reputation. The star in the top bar shows your rank and how far you are toward the next;
          the end-of-day summary tells you what&apos;s still needed.
        </p>
        <ul>
          {RANKS.slice(1).map((r) => (
            <li key={r.id}>
              <b>{r.name}</b>: {formatMoney(rankGross(r, rankScale))} gross and a reputation of{' '}
              {r.reputation}
            </li>
          ))}
        </ul>
        <p>Once you reach a rank you keep it, even if your reputation slips later.</p>
        <p>
          Reaching {RANKS[RANKS.length - 1].name} wins the game. You&apos;ll see your career on a
          trophy screen, then you can keep playing for as long as you like.
        </p>
        <h4>Expansion</h4>
        <p>
          A rank lets you buy more ground and building on the <b>Upgrades</b> tab. You pay up front
          and it&apos;s built overnight. The manufacturer&apos;s quota stays the same.
        </p>
        <ul>
          {EXPANSION_IDS.map((id) => {
            const x = EXPANSIONS[id]
            return (
              <li key={id}>
                <b>{x.label}</b>: {formatMoney(x.cost)}, from {rankById(x.rank).name}. {x.blurb}
              </li>
            )
          })}
        </ul>
      </section>
      <section>
        <h3>Stats</h3>
        <p>
          The office computer&apos;s <b>Stats</b> tab{touch ? '' : ' (P)'} keeps every day you
          close: lifetime cars sold, gross, net and visitors, your close rate (cars sold for every
          visitor) and the gross per sale.
        </p>
        <p>
          It also keeps your records: the best day, week and month for gross, the most cars sold in
          a day, the biggest single deal and the longest run of days with a sale. The end-of-day
          summary tells you when you break one.
        </p>
        <p>
          The chart shows sales, gross, net, visitors, reputation or cash over the last{' '}
          {RECENT_DAYS} days or the whole game. {touch ? 'Tap' : 'Point at'} a bar to read it. Past{' '}
          {MAX_POINTS} days, the whole game is shown by week. Below it are your lifetime sales by
          model, by what brought the buyer in, and by who sold them.
        </p>
      </section>
      <section>
        <h3>Finance</h3>
        <p>
          The office computer&apos;s <b>Finance</b> tab{touch ? '' : ' (F)'} shows today&apos;s and
          this month&apos;s F&amp;I: buyers who financed or paid cash, those every lender declined,
          the lenders&apos; reserve, the products&apos; margin, the F&amp;I gross per deal and how
          often each product sells. It also lists the lenders, the credit tiers each takes and their
          rates. The day summary&apos;s seller table shows the F&amp;I each seller made at their own
          desk, and the finance manager gets a row for the deals they signed.
        </p>
        <p>
          The tab also counts the warranty contracts in force and the chargebacks still to land. A
          chargeback comes off the day&apos;s F&amp;I gross and your cash. On a deal the finance
          manager signed, their share of it comes back out of the day&apos;s commissions.
        </p>
      </section>
      <section>
        <h3>Service garage</h3>
        <p>
          The {EXPANSIONS[GARAGE_EXPANSION].label.toLowerCase()} has {GARAGE_BAYS} bays. Hire a
          mechanic for each from the staff panel; they work from opening to closing. The{' '}
          <b>Service</b> tab on the office computer (<OfficeKey touch={touch} keyName="B" />) shows
          what&apos;s in each bay and when it&apos;ll be done, and the used cars worth
          reconditioning. It can also send the used cars you take in to the shop the next morning on
          their own.
        </p>
        <p>
          Service clients drive in through the gate east of the east lot, park in the service spaces
          and wait at the garage&apos;s counter. {click} them and choose <b>Check in</b> to quote
          the job, or hire a <b>service advisor</b> to do it. Most take the quote. They&apos;re told
          when it&apos;ll be ready: within an hour and they sit and wait, otherwise they leave the
          car and come back for it. They pay for labor and parts when they collect it. A few come
          from town every day, and your clients bring the cars you sold them (see Clients on the
          Selling tab), so the bigger your book, the busier the garage. Mondays are busiest, and the
          shop is shut on Sundays.
        </p>
        <p>
          The <b>shop rate</b> is set on the Service tab:{' '}
          {RATE_IDS.map(
            (id) => `${RATE_LEVELS[id].label} ${formatMoney(RATE_LEVELS[id].hourly)}`,
          ).join(', ')}{' '}
          an hour of labor. A lower rate brings more clients (from the next day) and more of them
          say yes; a higher one earns more from fewer.
        </p>
        <p>
          Sometimes the mechanic finds more work on a client&apos;s car, like worn brake pads.{' '}
          {click} the client in the garage and choose <b>Recommend work</b>, or press <b>Call</b> on
          the Service tab if they left the car; a service advisor offers it on their own. About half
          say yes at the standard rate, fewer at a higher one. If they do, the job grows, so does
          the bill and the car is ready later. Offer it before the car is done, or the sale is lost.
        </p>
        <p>
          A happy client adds to your reputation. A car ready after the time promised, or a client
          turned away (no mechanic, or no time left before closing), costs a point. So does one who
          gives up waiting at the counter, like any customer. Now and then a job doesn&apos;t hold:
          the client drives back about {COMEBACK_DELAY} minutes later for a free redo, and it costs
          a point. Skilled mechanics have far fewer comebacks.
        </p>
        <p>
          Some months the manufacturer <b>recalls</b> a model, from the {dayOrdinal(RECALL_FIRST)}{' '}
          to the {dayOrdinal(RECALL_LAST)}. About {Math.round(RECALL_RESPONSE * 100)}% of the people
          you sold one to bring it in over that time, on top of the usual clients, your own clients
          who drive one first (the notice says how many there are). Check them in like anyone else:
          they pay nothing, and the manufacturer pays for the work ({formatMoney(WARRANTY_HOURLY)}{' '}
          an hour, and the parts at cost). Extra work found on a recalled car is paid by the client
          as usual. The Calendar and Service tabs show the recall on now.
        </p>
        <p>
          A job still in a bay at closing, or a client&apos;s car still waiting for one, is finished
          in overtime, at {formatMoney(OVERTIME_HOURLY)} an hour, taken off the day&apos;s net.
          Clients who left their car collect it after hours. Your own cars still waiting for a bay
          go back on sale and the parts money comes back.
        </p>
      </section>
      <section>
        <h3>Wear from test drives</h3>
        <p>
          Every test drive brings the car back dirtier ({Math.round(DRIVE_DIRT.dry * 100)} points of
          clean, {Math.round(DRIVE_DIRT.rain * 100)} in the rain), and a used car comes back with{' '}
          {DRIVE_MILES.min}–{DRIVE_MILES.max} more miles, so it&apos;s worth a little less. About
          one drive in {Math.round(1 / DING_BASE)} comes back with a <b>ding</b>: a dent you can see
          on its side, and buyers are {Math.round(DING_PENALTY * 100)} points less likely to take
          it. It&apos;s rarer with a skilled salesperson or you riding along, and more likely in the
          rain.
        </p>
        <p>
          {click} a dented car and choose <b>Fix dent</b> to send it to the garage: you pay for the
          parts ({formatMoney(JOBS.ding.parts.min)}–{formatMoney(JOBS.ding.parts.max)}) and a
          mechanic fixes it in about {JOBS.ding.minutes} minutes, with the parts on its cost.
          Reconditioning a used car fixes a dent too. Without a garage you can still sell it as it
          is, at the lower odds.
        </p>
      </section>
      <section>
        <h3>The rival across the road</h3>
        <p>
          Once you reach {rankById(OPENING_RANK).name}, Nazma buys the lot across the road. A week
          or so later {RIVAL_NAMES[0]} opens there, a little under your prices, and some of the
          town&apos;s shoppers go to him instead of you: up to {Math.round(MAX_SHARE * 100)}% of
          them.
        </p>
        <p>
          A better reputation and ads running keep more of them coming to you, and so does pricing
          close to his. He grows stronger while he does well and weaker while he doesn&apos;t.
        </p>
        <p>
          You can see his lot from the sidewalk. While it&apos;s open, the top bar shows the share
          of today&apos;s buyers he takes, and every Monday morning you hear how he did last week.
          The <b>Rival</b> tab on the office computer (<OfficeKey touch={touch} keyName="K" />) has
          his share day by day, his strength and his price on every model.
        </p>
        <p>
          Each Monday he picks a move for the week, shown on his banner, in the Rival tab and in the
          Monday report: a <b>price war</b> ({Math.round(PRICE_WAR_UNDERCUT * 100)}% deeper under
          MSRP), an <b>ad blitz</b> (your ads bring in {Math.round(BLITZ_CUT * 100)}% fewer
          shoppers), a <b>sale weekend</b> (more of the town goes to him Friday to Sunday, often on
          your own sale weekends) or a quiet week.
        </p>
        <p>
          Keep his weekly share under {Math.round(BUST_SHARE * 100)}% for {BUST_WEEKS} Mondays
          running and he goes bust. His lot is boarded up, your reputation goes up {BUST_REPUTATION}
          , his buyers come to you for a week ({Math.round(BUST_TRAFFIC * 100)}% more shoppers), and
          Nazma leaves you alone while he&apos;s shut. About {Math.round(CLOSED_DAYS / 7)} weeks
          later he&apos;s back with a week&apos;s notice, under a new name and a little stronger.
          The Rival tab counts the rivals you&apos;ve beaten.
        </p>
        <p>
          <b>Nazma at the auction.</b> While his lot is open he bids at the dealer auction too,
          under his lot&apos;s name, on most lots, and the more desperate he gets the higher he
          goes. A car of yours he buys there goes on his lot across the road, beside any he stole.
          Now and then he runs a car he stole from you in the last month at the auction, badged{' '}
          <b>Yours, stolen</b>: buy it back and it&apos;s yours again, and your reputation goes up{' '}
          {REPUTATION_POINTS.buyBack}.
        </p>
      </section>
      <section>
        <h3>Manufacturer&apos;s quota</h3>
        <p>
          On the 1st of each month the manufacturer sets a sales target of {QUOTA_RANGE.min} to{' '}
          {QUOTA_RANGE.max} cars, more in busy months and with a good reputation. The flag in the
          top bar shows the cars sold so far against it and the days left; the <b>Calendar</b> tab
          shows how it&apos;s going.
        </p>
        <p>
          At the end of the month the manufacturer pays a <b>holdback</b>: a share of the sticker
          price of every car sold that month. Nothing below {Math.round(HOLDBACK_FLOOR * 100)}% of
          the target, a little from there, {(HOLDBACK_RATE * 100).toFixed(2)}% for hitting it and{' '}
          {Math.round(HOLDBACK_STRETCH * 100)}% from {Math.round(HOLDBACK_STRETCH_AT * 100)}%. Every
          new car sold counts, whoever makes it; used cars don&apos;t.
        </p>
        <p>
          The manufacturer also surveys every new-car buyer: the month&apos;s average visit score is
          its <b>CSI</b>. It scales the holdback: × {CSI_FACTORS.under} under {CSI_FLOOR}, × 1 at{' '}
          {CSI_PAR}, up to × {CSI_FACTORS.top} from {CSI_TOP}. The Calendar and Clients tabs show
          the month&apos;s CSI so far.
        </p>
      </section>
      <section>
        <h3>Franchise tier</h3>
        <p>
          The manufacturer ranks its dealers Bronze, Silver and Gold, and you start at Bronze. A
          month that meets the quota moves you up a tier, as long as its CSI is {CSI_TIER_MIN} or
          better; one under {Math.round(HOLDBACK_FLOOR * 100)}% of it drops you a tier. A higher
          tier pays less for stock, gets a bigger holdback and may order the top models:
        </p>
        <ul>
          {TIERS.map((t) => {
            const models = (Object.keys(MODEL_TIER) as CarModel[]).filter(
              (m) => MODEL_TIER[m] === t,
            )
            return (
              <li key={t}>
                <b>{tierName(t)}</b>: invoice{' '}
                {TIER_PERKS[t].invoice < 1
                  ? `${Math.round((1 - TIER_PERKS[t].invoice) * 100)}% off`
                  : 'at list'}
                , holdback × {TIER_PERKS[t].holdback}
                {models.length > 0 && <>, unlocks the {models.map(carName).join(' and ')}</>}
              </li>
            )
          })}
        </ul>
        <p>
          Locked models are greyed out on the Stock tab. The Calendar tab shows your tier and what
          it takes to move.
        </p>
      </section>
      <section>
        <h3>Sale weekends</h3>
        <p>
          A few holiday weekends a year (Friday to Sunday) are sales:{' '}
          {EVENTS.map((e) => e.label).join(', ')}. They bring up to twice the visitors, more of them
          bargain hunters, and everyone expects a bigger discount, so you sell more cars at thinner
          margins. You get a week&apos;s warning: stock up and book ads beforehand. The Calendar tab
          shows when the next one is, and the owner may ask for more sales that day.
        </p>
      </section>
      <section>
        <h3>Advertising</h3>
        <p>
          Book a campaign on the <b>Marketing</b> tab
          {touch ? (
            ''
          ) : (
            <>
              {' '}
              (<kbd>M</kbd>)
            </>
          )}
          . You pay up front, and it brings extra visitors every day it runs, from tomorrow. Each
          channel draws its own crowd:
        </p>
        <ul>
          {CHANNEL_IDS.map((id) => {
            const c = CHANNELS[id]
            return (
              <li key={id}>
                <b>{c.label}</b>: {formatMoney(c.cost)} for {c.days} days, about {c.visitors} extra
                a day. {c.reaches}.
              </li>
            )
          })}
        </ul>
        <p>
          Booking a channel again while it runs brings fewer extra visitors. The summary shows how
          many visitors each source brought and what they bought, so you can see which ads pay.
        </p>
      </section>
      <section>
        <h3>Improvements</h3>
        <p>
          About {Math.round(WALK_IN_CHANCE * 100)} in 100 passers-by turn in to start with. Buy
          upgrades on the <b>Upgrades</b> tab
          {touch ? (
            ''
          ) : (
            <>
              {' '}
              (<kbd>U</kbd>)
            </>
          )}
          : you pay once, it goes up overnight and stays for good. Out front, a sign or a tube man
          draws more people in. In the showroom, buyers hope for less off and say yes a little more
          often. A done-up waiting area keeps waiting customers there longer, and a staff room keeps
          the staff happier.
        </p>
        {(Object.keys(AREA_LABELS) as ImprovementArea[]).map((area) => (
          <Fragment key={area}>
            <h4>{AREA_LABELS[area]}</h4>
            <ul>
              {IMPROVEMENT_IDS.filter((id) => IMPROVEMENTS[id].area === area).map((id) => {
                const u = IMPROVEMENTS[id]
                return (
                  <li key={id}>
                    <b>{u.label}</b>: {formatMoney(u.cost)}. {effectLabel(id)}.
                    {u.requires && (
                      <> Replaces the {IMPROVEMENTS[u.requires].label.toLowerCase()}.</>
                    )}
                  </li>
                )
              })}
            </ul>
          </Fragment>
        ))}
        <p>Ads, upgrades and expansions come off the net on the day you pay for them.</p>
      </section>
    </>
  )
}

function PeopleTab({ touch, click }: TabProps) {
  const level = useGame(levelTuning)
  return (
    <>
      <section>
        <h3>Staff</h3>
        <p>
          {touch ? (
            <>Tap Staff</>
          ) : (
            <>
              Press <kbd>H</kbd> or click Staff
            </>
          )}{' '}
          to hire from the day&apos;s applicants. Everyone who came in is paid at closing. You can
          have up to {ROLE_LIMITS.sales} salespeople and one of each other role; the{' '}
          {EXPANSIONS['showroom-wing'].label.toLowerCase()} makes room for{' '}
          {roleLimits(['showroom-wing']).sales} salespeople and{' '}
          {roleLimits(['showroom-wing']).porter} lot porters, and the{' '}
          {EXPANSIONS[GARAGE_EXPANSION].label.toLowerCase()} for a mechanic per bay (see{' '}
          <b>Business</b>).
        </p>
        <ul>
          <li>
            <b>Salespeople</b> greet, haggle and sign buyers at their own desk or hand them to
            finance, for {Math.round(SALES_COMMISSION * 100)}% of the gross (at least{' '}
            {formatMoney(MIN_COMMISSION)}). Seasoned ones hold nearer MSRP, get more yeses and greet
            customers on arrival; green ones open lower and give in sooner. None sell below cost.
            They take trade-ins and buy from sellers too (see <b>Selling</b>). They leave alone a
            customer you&apos;re walking to, and a tick marks someone they&apos;re helping. A
            shopper who asked for a test drive (🔑) gets one before any talk of price: the
            salesperson rides along, off the floor until it&apos;s back, and picks the talking
            points, the right one more often the more skilled they are. While you&apos;re talking to
            a 🔑 shopper, <b>Send with …</b> in the customer panel hands them to your best free
            salesperson, who takes them out and carries on with the sale, so you can stay on the
            floor.
          </li>
          <li>
            A <b>receptionist</b> keeps waiting customers patient. With nobody waiting, they call
            clients from the book, slower and less persuasively than you, and tell you when someone
            books. Turn their calls off in the Clients tab.
          </li>
          <li>
            A <b>finance manager</b> takes the office desk while your own desk stays yours: lead a
            buyer to the office, {click.toLowerCase()} them and choose <b>Hand off to finance</b>,
            and you&apos;re free for the next customer. Buyers wait in the lounge if finance is
            busy. They run the F&amp;I menu by skill, and even an average one pitches products
            better than you do: they pick the lender that pays the best reserve, mark up more the
            more skilled they are (less for good credit) and present products until a yes gets
            unlikely, taking a little longer for each. A buyer no lender takes is asked for more
            down. They earn {formatMoney(FINANCE_FEE)} a deal plus {Math.round(FI_COMMISSION * 100)}
            % of its F&amp;I gross.
          </li>
          <li>
            A <b>lot porter</b> washes the dirtiest cars all day.
          </li>
          <li>
            A <b>security guard</b> patrols the lot and deals with Nazma (below); the more skilled,
            the further they see.
          </li>
          <li>
            A <b>mechanic</b> works a bay in the service garage, once you&apos;ve built it, fixing
            clients&apos; cars first, then reconditioning used cars. The more skilled, the faster
            the work and the fewer cars that come back for a redo. Someone thinking of quitting
            downs tools, and a job left in a bay waits for the next mechanic.
          </li>
          <li>
            A <b>service advisor</b> sits at the garage&apos;s counter and checks service clients
            in, so you don&apos;t have to, and offers clients the extra work the mechanics find. The
            more skilled, the quicker, and the more often clients say yes.
          </li>
          <li>
            A <b>used-car manager</b> can be hired once the dealer auction is open to you (
            {rankById(AUCTION_RANK).name}). They work from the kiosk on the lot. The day before an
            auction (and on its morning) they look over every lot on the run list for free, the more
            skilled the closer. Set a <b>max bid</b> on any lot on the Auction tab, and on auction
            day they leave at {formatTime(BUYER_LEAVE)} and bid it for you whenever you&apos;re
            outbid, up to that max, while you work the floor. What they win is yours, like any lot.
            They also suggest stale used cars to wholesale, and with <b>Auto-wholesale</b> on (the
            Auction tab) send long-held ones to the auction themselves. The schedule never gives
            them Tuesday or Wednesday off.
          </li>
        </ul>
      </section>
      <section>
        <h3>Growth and raises</h3>
        <p>
          Staff get better with work. Every day they come in, and every sale, signing, wash,
          check-in, call, job, chase, auction inspection or auction win, earns experience, and
          enough of it raises their skill a star: a steady worker gains a level every three to four
          weeks. Each hire can only grow so far, shown as hollow stars after their skill (applicants
          show theirs too), and a bar under their name fills toward the next level.
        </p>
        <p>
          A level-up comes with a request for the new level&apos;s wage, shown in the staff panel.{' '}
          <b>Grant</b> pays it from the next closing; <b>Decline</b> keeps their old wage. Leave it
          unanswered for {RAISE_ASK_DAYS} days and they give up asking, which counts as a no.
        </p>
      </section>
      <section>
        <h3>Morale</h3>
        <p>
          Each employee has a morale, the face by their name in the staff panel. Hover it, or{' '}
          {click.toLowerCase()} them on the lot, to see what moved it at the last closing. Fair pay,
          sales, finished jobs and running Nazma off lift it; pay under the wage for their skill, a
          raise turned down (or left to lapse), shoppers walking out on them, comebacks and
          coworkers leaving bring it down. Left alone, it drifts back toward the middle, and no
          single day moves it more than {MAX_DAILY_MORALE} points.
        </p>
        <p>
          Happy staff work and learn a little faster; unhappy ones a little slower, and Nazma finds
          them easier to poach.{' '}
          {level.moraleQuits ? (
            <>
              Someone who ends {QUIT_WARN_DAYS} days in a row under {LOW_MORALE} warns you (😟 over
              their head), and {NOTICE_DAYS} days later hands in notice. <b>Keep</b> them with a
              raise, which cheers them up too, or they leave at closing.
            </>
          ) : (
            <>On Easy, nobody quits over morale.</>
          )}
        </p>
      </section>
      <section>
        <h3>Schedule and days off</h3>
        <p>
          Each employee has a day off a week, two in a role with three or more of them. The game
          picks them: quiet days first, never Friday or Saturday, spread so each role has someone in
          every day it can (with only one of a role, their day off leaves a gap), and Sundays for
          the garage&apos;s staff, when it&apos;s shut. A new hire gets theirs when they join, and
          the morning notice says who&apos;s off.
        </p>
        <p>
          The staff panel&apos;s <b>Schedule</b> shows the week: {click.toLowerCase()} a day to give
          it off or take it back (from tomorrow), or <b>Auto</b> to let the game pick again. Under
          the grid are the days a role has nobody in, and the Calendar tab marks them as a gap. A
          day off isn&apos;t paid. Work someone more than {FATIGUE_DAYS} days in a row and they
          tire: each extra day costs them a little morale and slows their work, until a day off.
        </p>
      </section>
      <section>
        <h3>Training and promotion</h3>
        <p>
          <b>Train</b> in the staff panel books someone on a course on their next working day (clear
          of Friday and Saturday when it can), for a fee from{' '}
          {formatMoney(Math.min(...Object.values(TRAINING_FEES)))} to{' '}
          {formatMoney(Math.max(...Object.values(TRAINING_FEES)))} by role, paid that morning. They
          spend the day away, paid, and come back with about two weeks of experience, up to their
          potential. The <b>Advanced</b> course costs {ADVANCED_FEE}× as much, can be taken once,
          and raises how far they can grow by a star as well. A course leaves the role short that
          day: the Schedule view shows it (📚), and a day it leaves nobody in counts as a gap. You
          can call a course off until the day.
        </p>
        <p>
          At skill 5, after {SENIOR_DAYS} days on the team and with morale of {SENIOR_MORALE} or
          more, you can <b>Promote</b> someone to their role&apos;s Senior title (★), one per role:
          a {Math.round((SENIOR_RAISE - 1) * 100)}% raise and a lift in morale. Nazma finds a senior
          half as easy to poach, the rest of their role learns {Math.round((MENTOR_XP - 1) * 100)}%
          faster on days they&apos;re in, and each title brings a perk:
        </p>
        <ul>
          {(Object.keys(SENIOR_TITLES) as (keyof typeof SENIOR_TITLES)[]).map((role) => (
            <li key={role}>
              <b>{SENIOR_TITLES[role]}</b>: {SENIOR_PERKS[role].text}.
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3>Keeping the team happy</h3>
        <p>
          {click} an employee and choose <b>Praise</b> for +{PRAISE_MORALE} morale, once a day each.
          Praise again within {PRAISE_GAP} days is worth half.
        </p>
        <p>
          Mornings until {formatTime(HUDDLE_LATEST)}, {click.toLowerCase()} your desk and choose{' '}
          <b>Morning huddle</b>: you&apos;re at the desk for {HUDDLE_MINUTES} game minutes, and
          everyone at their post gets +{HUDDLE_MORALE} morale. One a day.
        </p>
        <p>
          The <b>Staff break room</b> on the Upgrades tab
          {touch ? (
            ''
          ) : (
            <>
              {' '}
              (<kbd>U</kbd>)
            </>
          )}{' '}
          puts a table, chairs and a fridge in the office: {effectLabel('break-room')}. When
          it&apos;s quiet, idle staff take a {`${BREAK_MINUTES}-minute`} break there once in the
          morning and once in the afternoon (☕ in the staff panel), {MAX_ON_BREAK} at a time, never
          while customers are waiting.
        </p>
        <p>
          On the month&apos;s last day, whoever did the most work that month (weighed by role, so
          every role has a chance) is <b>Employee of the Month</b> (🏆): a {formatMoney(EOTM_BONUS)}{' '}
          bonus, +{EOTM_MORALE} morale, +{EOTM_TEAM_MORALE} for everyone else, and their name on the
          plaque in the showroom.
        </p>
      </section>
      <section>
        <h3>Employee pages</h3>
        <p>
          {click} a name in the staff panel, or on the Stats tab
          {touch ? (
            ''
          ) : (
            <>
              {' '}
              (<kbd>P</kbd>)
            </>
          )}
          , for that employee&apos;s page: when they were hired and at what skill, each level
          they&apos;ve grown and when, their morale and what moved it last night, their record for
          the role (days worked, experience, cars sold, washes, jobs, calls and so on, counted every
          day you close), and their Senior title and Employee of the Month wins.
        </p>
      </section>
      <section>
        <h3>The owner</h3>
        <p>
          Every two or three days the owner drops by at opening and sets a goal for the day, shown
          in the top bar: sales, revenue, gross profit, a body type, no impatient walk-outs or a
          reputation boost. Meet it by closing for a {formatMoney(ownerBonus(level.ownerBonus))}{' '}
          bonus.
        </p>
      </section>
      <section>
        <h3>Nazma</h3>
        <p>
          A former employee with it in for the place, in a dark hoodie and a red badge. From day{' '}
          {level.firstNazmaDay}, every few days he smears grime over two or three cars (lot first),
          or has a quiet word with one of your staff, the more skilled the likelier, and offers them
          a job.
        </p>
        <p>
          {click} him and choose <b>Confront</b> to run him off before he does it. A security guard
          makes his visits rarer and chases him off on sight; the porter cleans up after him.
        </p>
        <p>
          Someone he talks round is <i>thinking of quitting</i> (a ? on their badge). Press{' '}
          <b>Keep</b> in the staff panel before closing for a {Math.round(RETENTION_RAISE * 100)}%
          raise (at least {formatMoney(MIN_RETENTION_RAISE)} a day), or they leave at closing, paid
          for the day.
        </p>
        <p>
          From day {FIRST_THEFT_DAY}, some nights he drives a lot car away, pricier ones first. It
          is written off at cost, and a floored car&apos;s loan is called in the next morning. A
          security guard on the payroll stops him.
        </p>
        <p>
          Once his own lot is open across the road, he crosses over from it. Cars he steals go up
          for sale there, and anyone he poaches who quits goes to work for him, making his business
          stronger. The worse his lot does, the more desperate he gets: up to twice as many visits,
          thefts and poaching tries.
        </p>
      </section>
    </>
  )
}

function ControlsTab({ touch }: TabProps) {
  const controls = touch ? TOUCH_CONTROLS : CONTROLS
  return (
    <>
      <section>
        <h3>Controls</h3>
        <div className="how-controls">
          {controls.map(([key, label]) => (
            <div key={key} className="control">
              <kbd>{key}</kbd>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h3>Sound</h3>
        <p>
          The 🔊 button in the top bar sets master, music, effects and voice volumes, and mutes it
          all
          {touch ? (
            '.'
          ) : (
            <>
              {' '}
              (or press <kbd>N</kbd>).
            </>
          )}{' '}
          They&apos;re kept on this device, apart from your save.
        </p>
        <p>
          Listen for the lot: a chime when a customer walks in, a jingle on a sale, a slammed door
          from someone leaving unhappy, the hiss of a wash and the scuff of Nazma smudging a car.
          The music follows the day and goes muffled while this guide is open.
        </p>
        <p>
          Everyone talks in gibberish, each in their own voice: hellos, back and forth over a car, a
          questioning counter, a happy yes or a grumble. You only hear the people near you.
        </p>
      </section>
      <section>
        <h3>Graphics</h3>
        <p>
          The same 🔊 panel has a Graphics setting. On Auto, the game lowers the detail (sharpness,
          shadow quality and rain) when it stutters, and raises it again a minute later if it runs
          smoothly. High and Low hold the detail where you put it. It&apos;s kept on this device
          too.
        </p>
      </section>
    </>
  )
}

/** Every walkthrough the game has unlocked, Later ones first, to start again. */
function TutorialsTab({ touch }: TabProps) {
  const playing = useGame((s) => s.screen === 'playing')
  const later = useGame((s) => s.tutorialsLater)
  const unlocked = useGame(
    useShallow((s) => TUTORIAL_IDS.filter((id) => TUTORIALS[id].unlocked(s))),
  )
  const ids = [...unlocked].sort((a, b) => Number(later.includes(b)) - Number(later.includes(a)))
  return (
    <section>
      <h3>Walkthroughs</h3>
      {ids.length === 0 ? (
        <p>
          {playing
            ? 'Nothing unlocked has a walkthrough yet. They come up as features open.'
            : 'Start or continue a game to replay its walkthroughs.'}
        </p>
      ) : (
        <ul className="tutorial-list">
          {ids.map((id) => (
            <li key={id}>
              <span>
                <b>{TUTORIALS[id].title}</b>
                {later.includes(id) && <span className="muted"> · saved for later</span>}
                <br />
                <span className="muted">{wordingFor(TUTORIALS[id].card[0], touch)}</span>
              </span>
              <button
                className="btn btn-small"
                disabled={!playing}
                onClick={() => useGame.getState().startTutorial(id)}
              >
                Start
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

const TAB_BODIES: Record<GuideTab, (p: TabProps) => ReactNode> = {
  basics: BasicsTab,
  selling: SellingTab,
  business: BusinessTab,
  people: PeopleTab,
  controls: ControlsTab,
  tutorials: TutorialsTab,
}

/**
 * A short guide in tabs: shown when a new game starts, and again on `?` or
 * from the title screen. Reopening keeps the last tab; ← and → switch tabs.
 */
export function HowToPlay() {
  const open = useGame((s) => s.helpOpen)
  const askedTab = useGame((s) => s.helpTab)
  const touch = useMediaQuery(COARSE)
  const [tab, setTab] = useState<GuideTab>('basics')
  // Opened on a tab (the catch-up's Tutorials), it starts there; `toggleHelp`
  // clears the ask on every other open, so asking again switches again.
  const [lastAsk, setLastAsk] = useState(askedTab)
  if (askedTab !== lastAsk) {
    setLastAsk(askedTab)
    if (askedTab) setTab(askedTab)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'ArrowLeft' && e.code !== 'ArrowRight') return
      e.preventDefault()
      const step = e.code === 'ArrowRight' ? 1 : -1
      setTab((t) => {
        const i = TABS.findIndex(([id]) => id === t)
        return TABS[(i + step + TABS.length) % TABS.length][0]
      })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null
  const Body = TAB_BODIES[tab]

  return (
    <div className="modal-backdrop">
      <div className="panel day-summary how-to-play" role="dialog" aria-label="How to play">
        <div className="info-kicker">How to play</div>
        <h2>Run the lot</h2>
        <div className="panel-tabs" role="tablist">
          {TABS.map(([t, label]) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={tab === t ? 'btn btn-small btn-primary' : 'btn btn-small'}
              onClick={() => setTab(t)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="how-body" key={tab} role="tabpanel">
          <Body touch={touch} click={touch ? 'Tap' : 'Click'} />
        </div>
        <button
          className="btn btn-primary"
          autoFocus
          onClick={() => useGame.getState().toggleHelp(false)}
        >
          Let&apos;s go
        </button>
      </div>
    </div>
  )
}
