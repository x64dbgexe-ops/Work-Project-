const OBJECTION_GROUPS = [
  {
    id: "reschedule-flexibility",
    label: "Reschedule & Flexibility",
    scenarios: [
      { id: "cant-set-dates", label: "Cant Set Dates" },
      { id: "unsure-dates", label: "Unsure about dates" },
      { id: "what-if-dont-make-it", label: "What if I don't make it" },
      { id: "can-change-later", label: "Can I change it later" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "A lot of our guests aren't 100% sure about their exact dates upfront, and that's why our process is set up with flexibility built in. In verification, they'll walk you through how easy it is to reschedule or even change your destination if needed — so you're never stuck. That helps take the pressure off, right?",
      },
      {
        number: 2,
        text:
          "I get it, life's busy and plans can change. That's exactly why we make it easy. In verification, they'll explain how you can move your dates around without losing your vacation or your deposit. We'll make sure everything works with your schedule before it's set in stone. That sounds fair, doesn't it?",
      },
      {
        number: 3,
        text:
          "That's a great question, and just so you know, we actually cover all of that in the verification step before anything is secured. We won't run your card or finalize your reservation until you've gone over your options and you're completely comfortable with the dates. That way, you stay in control - fair enough?",
      },
    ],
  },
  {
    id: "intro-rebuttals",
    label: "Intro Rebuttals",
    scenarios: [
      { id: "no-time", label: "I don't have time" },
      { id: "not-interested", label: "Not interested" },
      { id: "at-work", label: "I'm at work" },
      { id: "cant-talk", label: "Can't talk" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I completely understand where you're coming from. I'm not calling to pressure you into anything. I'm reaching out because your package qualifies for some free upgrades. Give me 30 seconds to explain what that includes, and if it's not a fit, we'll leave it right there. Fair?",
      },
      {
        number: 2,
        text:
          "I hear you. I'm not here to twist your arm. Because you purchased a package with us, you qualified for a free night on us added to your primary trip. Let me take one minute to show you how it works, and if it doesn't make sense for you, we'll call it a day. Sound fair?",
      },
      {
        number: 3,
        text:
          "I can appreciate that. This is really just about awareness. Your package opened the door to some free upgrades to your primary trip. Let me quickly walk you through what that looks like, and you can decide if it's worth exploring. Deal?",
      },
      {
        number: 4,
        text:
          "I understand your hesitation. I'm not here to sell you anything. I'm here to make sure you don't miss the loyalty upgrades you earned by being a VIP guest of ours. I'll lay it out clearly, and if it's not something you want, we'll respectfully move on. Does that work?",
      },
      {
        number: 5,
        text:
          "I get where you are coming from. Most people are skeptical at first. That's exactly why I want to show you the perks that come with your package. You'll stay in control the entire time, and you can always say no at the end. Fair enough?",
      },
    ],
  },
  {
    id: "call-me-back",
    label: "Call Me Back",
    scenarios: [{ id: "call-me-back", label: "Call me back" }],
    rebuttals: [
      {
        number: 1,
        text:
          "I hear you — and that's exactly why I don't want to play phone tag. Most people never reconnect and end up not using what they paid for. Give me two quick minutes now to show you what you qualified for, and then you can decide if it's even worth a callback. Fair?",
      },
      {
        number: 2,
        text:
          "That makes sense, sounds like you're busy — that's exactly why I'll keep this quick. Let me give you the highlights of what you unlocked so you know what you actually have. Then if you still want a callback, at least it'll be worth your time. Deal?",
      },
      {
        number: 3,
        text:
          "Before I let you go, do me a quick favor — this is exactly what usually gets missed. Give me two minutes to show you what you qualified for because of your package. If it's not something you'd use, we'll leave it there and you won't hear from me again. Fair?",
      },
    ],
  },
  {
    id: "not-traveling",
    label: "Not Traveling Right Now",
    scenarios: [{ id: "not-traveling-now", label: "I'm not traveling right now" }],
    rebuttals: [
      {
        number: 1,
        text:
          "I completely get it. Travel isn't always something we're thinking about every day. The good news is there's nothing you need to commit to right now. Let me simply show you the flexible dates and destinations. If something stands out, fantastic. If not, we part as friends. Fair enough?",
      },
    ],
  },
  {
    id: "presentation-not-disclosed",
    label: "Wasn't Told About a Presentation",
    scenarios: [{ id: "no-presentation-disclosure", label: "I wasn't told about a presentation" }],
    rebuttals: [
      {
        number: 1,
        text:
          "I hear you — and I totally get how that could be surprising if it wasn't clearly explained up front. But yes, the reason we're able to offer the trip at such a discounted rate is because of the 120-minute resort preview you agreed to when the package was purchased. That preview funds the discount — it's what makes the offer possible. Makes sense, right?",
      },
    ],
  },
  {
    id: "upset-guest",
    label: "Upset Guest",
    scenarios: [
      { id: "upset-frustrated", label: "I'm upset / frustrated" },
      { id: "things-went-wrong", label: "Things didn't go right" },
      { id: "dont-want-another-call", label: "I don't want another call" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I hear you, and I'd probably feel the same way if I were in your shoes. That's actually exactly why I'm calling. My job isn't to sell you anything — it's to fix what didn't get handled and make sure you can actually use what you already paid for. Give me one minute to show you what I can do for you, and if it doesn't help, we'll leave it there. Fair?",
      },
      {
        number: 2,
        text:
          "I completely understand your frustration, and you're not wrong for feeling that way. It sounds like things didn't go the way they should have — and that's on us to fix. That's exactly why I'm reaching out. Let me take a minute to walk you through what we can do to make this right and get you the value you were supposed to have. If it doesn't make sense, we'll stop there. Does that work?",
      },
      {
        number: 3,
        text:
          "I get it. When something doesn't go right, the last thing you want is another call. That's exactly why I'll keep this simple. You're already in control here — I just want to show you what options you have so you're not leaving value on the table. Give me 60 seconds, and you can decide if it's worth moving forward.",
      },
    ],
  },
  {
    id: "want-refund",
    label: "I Want a Refund",
    scenarios: [
      { id: "want-refund", label: "I want a refund" },
      { id: "want-money-back", label: "I want my money back" },
      { id: "process-refund", label: "Process my refund" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I hear you. Before we process a refund, give me 30 seconds to show you how you can still use this so you don't leave anything on the table. If it still doesn't make sense, I'll get you to guest services right away. Fair enough?",
      },
      {
        number: 2,
        text:
          "I get wanting your money back. Real quick — let me show you a couple ways you can still use this first. If it doesn't work for you, I'll connect you to guest services. Sound fair?",
      },
      {
        number: 3,
        text:
          "Totally understand. Before I send you to guest services, let me show you how we can adjust this to fit what you need. If it's still not a fit, we'll take care of the refund. Deal?",
      },
      {
        number: 4,
        text:
          "Not a problem, I can help with that. Before I do, let me show you what options you still have so you're not losing out. If it's not for you, I'll send you to guest services. Sound good?",
      },
    ],
  },
  {
    id: "qualifier-rebuttals",
    label: "Qualifier Rebuttals",
    scenarios: [
      { id: "why-asking", label: "Why are you asking?" },
      { id: "income", label: "Income question" },
      { id: "age", label: "Age question" },
      { id: "refuses-to-answer", label: "Refuses to answer" },
      { id: "qualified", label: "Qualified" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I understand. We ask because your initial trip has a presentation, and different resorts have varying qualifications to attend. That makes sense, right? Back to quals.",
      },
      {
        number: 2,
        text:
          "I totally get it. The only reason I am asking is because our resort partners require certain qualifications for different resort properties. This way, I can get you the best resorts with the best accommodations, and I'm sure you want that, right? Back to quals.",
      },
      {
        number: 3,
        text:
          "We're not the IRS, and we aren't asking for your W-2s....haha. We are just confirming for the resort prior to you traveling, and I'm sure you understand that, right? Back to quals.",
      },
      {
        number: 4,
        text:
          "That's no problem. My records show that your household income is above 50k. Is that correct?",
      },
      {
        number: 5,
        text:
          "That's no problem. My records indicate you are at least 28 years old. Is that correct?",
      },
      {
        number: 6,
        text:
          "Thank you for taking the time to speak with me today. You are the most important part of Monster, and we look forward to getting you on vacation soon!",
      },
      {
        number: 7,
        text:
          "Thanks for helping me keep your profile up to date! Based on that, we've got a pretty great destination that I know you'll love!",
      },
    ],
  },
  {
    id: "do-not-want-to-buy",
    label: "I Do Not Want To Buy Anything",
    scenarios: [
      { id: "dont-want-to-buy", label: "I don't want to buy anything" },
      { id: "not-selling-me", label: "You're trying to sell me something" },
      { id: "already-paid", label: "I already paid for my package" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "Hey, I want to be super clear — I'm not calling to sell you anything. You already purchased your vacation package back on [insert date], so this isn't about buying anything new. It's about finally getting your money's worth and putting that trip to use. Even better, we're actually going to add value by including an extra night and a complimentary room upgrade just for getting this scheduled today. Let's go over the details real quick, and then you can tell me what you think — sound fair?",
      },
      {
        number: 2,
        text:
          "Hey, I get it — you're probably used to getting calls from people trying to sell you something. But this one's different. I'm not calling to ask you to spend a single dollar on the package you already paid for. The only thing you're getting today is more value — an extra night of vacation, and a nicer room, completely free, just for getting your dates locked in. I'll walk you through a couple of great destinations and some available dates. If you love it, awesome — we'll get you booked. If not, no pressure — we part as friends. Sound good?",
      },
    ],
  },
  {
    id: "want-original-destination",
    label: "I Want To Go Where I Paid For",
    scenarios: [
      { id: "want-paid-destination", label: "I want to go where I paid for" },
      { id: "not-my-destination", label: "That's not the destination I bought" },
      { id: "why-different-location", label: "Why a different location?" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I totally understand, and you're still going to get your trip to [guest destination] — right now, we simply don't have any tour availability in that specific location, which is why we're calling to help you get started somewhere that does have tour availability. If we can get you into a tour at [destination we're pitching], not only does that activate your package and lock in these special benefits — but remember the best part is that by booking this trip with me today it does not count against your remaining number of vacations on your package. That way, you still enjoy your original trip exactly how you envisioned it — just with more flexibility and extra value. That sounds fair, right?",
      },
      {
        number: 2,
        text:
          "I absolutely understand wanting to go to [guest destination] — and the good news is you still can! The only reason we're recommending [destination we're pitching] today is because it has open tour slots. That tour completes your requirements and unlocks everything else, but remember the best part is that by booking this trip with me today it does not count against your remaining number of vacations on your package. So by knocking out this easy first step, you'll have complete flexibility to travel wherever and whenever you'd like after. That's a solid win for you, don't you agree?",
      },
      {
        number: 3,
        text:
          "I totally get that, and here's the thing — we're just calling today to help you use what you already paid for before things expire or lock up. Once you complete this one tour, it opens up all of your options, including your original destination. So by taking advantage of one of the locations we do have right now, you're making sure you don't miss out and you're actually getting more than what you originally purchased. Fair enough, right?",
      },
    ],
  },
  {
    id: "availability-outside-offer",
    label: "Availability Outside What We Offer",
    scenarios: [
      { id: "different-dates", label: "Different dates than offered" },
      { id: "different-destination", label: "Different destination than offered" },
      { id: "not-available", label: "What I want isn't available" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I hear you — availability can be tight, especially in the more popular locations. That's exactly why we're reaching out now — to help you take advantage of what you've already paid for before your options get even more limited. Here's the win: just for locking in one of our available destinations today, this booking does not count against your remaining number of vacations on your package. So you're walking away with two trips — the one we're setting up today, and the original trip on your vacation package to use at your convenience, to the destination you desire with all the added benefits we've discussed. That's a pretty great deal, right?",
      },
    ],
  },
  {
    id: "dont-set-dates-today",
    label: "Don't Want To Set Dates Today",
    scenarios: [
      { id: "dont-set-dates", label: "I don't want to set dates today" },
      { id: "not-ready-dates", label: "I'm not ready to pick dates" },
      { id: "call-back-dates", label: "I'll set dates later" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I hear you, but just a heads-up — our availability is filling up fast. Since you haven't locked in your next trip yet, I'd hate for you to miss out. Do me a quick favor — pull up your calendar so I can show you what's still available. Sounds fair?",
      },
      {
        number: 2,
        text:
          "I get it, totally — but here's the cool part about working with my department: I get to offer special windows of travel along with an extra day and night completely free... just for setting dates today. Let's at least take a peek together — go ahead and open your calendar real quick so I can walk you through what I have. Sounds good?",
      },
      {
        number: 3,
        text:
          "Normally, most guests only get a handful of basic destinations — but because I have you on the phone now, I can include premium locations with free upgrades and an extra night on us. I mean, who doesn't want an extra day at a luxury resort, right? Let's take a quick look at the calendar together?",
      },
    ],
  },
  {
    id: "reschedule-rebuttals",
    label: "Reschedule Rebuttals",
    scenarios: [
      { id: "unsure-now", label: "I'm unsure right now" },
      { id: "need-flexibility", label: "I need flexibility" },
      { id: "worried-about-dates", label: "Worried about locking in dates" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I totally understand you're unsure right now. We make sure every guest has the flexibility they need. In fact, today our Verification Officer will review how you can add reschedule flexibility to your package — if that's something that matters to you. Fair enough?",
      },
      {
        number: 2,
        text:
          "Absolutely, I get it! We want you to feel confident and stress-free, which is why we offer total flexibility. Our Verification Officer will explain today how you can add reschedule flexibility to your package as soon as she jumps on the phone. Fair enough?",
      },
      {
        number: 3,
        text:
          "I completely understand where you are coming from. Just know we're proud to give our guests the ultimate peace of mind with 100% flexibility. During today's call, our Verification Officer will show you how easy it is to add reschedule flexibility to your package — if it's something you'd like to take advantage of?",
      },
    ],
  },
  {
    id: "talk-to-spouse",
    label: "I Have To Talk To My Spouse",
    scenarios: [
      { id: "talk-to-spouse", label: "I have to talk to my spouse" },
      { id: "check-with-partner", label: "I need to check with my partner" },
      { id: "cant-decide-alone", label: "I can't decide without them" },
    ],
    rebuttals: [
      {
        number: 1,
        text:
          "I totally understand wanting to loop your [husband/wife] in, but think about this — you're not booking just a trip, you're securing an experience the two of you will share together. At the end of the day, [he/she]'s going to love that you made the call to give you both this time away. Most of my guests actually feel proud when they surprise their partner with a vacation like this. Fair enough?",
      },
      {
        number: 2,
        text:
          "Here's the thing — you're not deciding on something just for you, you're deciding on a memory for both of you. You'll be spending those days with someone you love, enjoying every moment together. That's not really a decision that needs a long conversation, it's more like giving both of you a gift. Sound like a solid plan for now?",
      },
      {
        number: 3,
        text:
          "No problem at all. Most people I talk to hesitate because they want to double-check with their spouse, and then once they do, the answer is always the same: 'Of course, let's go!' This isn't a risky choice — it's a vacation in paradise, all-inclusive, stress-free. Honestly, it's one of the easiest yeses you'll ever give [him/her]. Fair enough?",
      },
      {
        number: 4,
        text:
          "Understandable, but just imagine how excited [he/she] will be when you tell [him/her], 'Honey, I took care of everything, we're going on a 6-day all-inclusive vacation together.' That's not the kind of surprise that backfires, it's the kind that wins you major brownie points. Sometimes the best decisions are the ones we make on the spot. Sounds good?",
      },
      {
        number: 5,
        text:
          "I hear you, but understand — you're not just booking a trip, you're locking in time away from the stress of everyday life, just the two of you. Time together is priceless. [He/She]'s not going to be upset that you secured a getaway, [he/she]'s going to be grateful you took action to make it happen. Sounds good?",
      },
    ],
  },
];
