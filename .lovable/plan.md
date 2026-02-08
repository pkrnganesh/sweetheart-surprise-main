

# 💖 The "Squishy" Valentine Prank App

A playful, shareable Valentine's invitation app with the signature "uncatchable No button" that makes saying yes the only option!

---

## Page 1: Link Generator (Home Page)

The landing page where anyone can create their personalized Valentine link.

**Features:**
- **Claymorphism Design** - Soft, 3D "clay" aesthetic with cotton candy pink (#ffcad4), deep rose (#f497ad), and cloud white
- **Two Input Fields** - "Your Name" and "Your Valentine's Name" with squishy, tactile styling
- **"Create My Valentine" Button** - Generates a shareable URL with the names encoded as parameters
- **Generated Link Display** - Shows the created link with a one-click "Copy Link" button
- **Preview Link** - Option to test the experience yourself before sharing

---

## Page 2: Valentine Invite (The Surprise)

The romantic experience page that opens when the valentine clicks the shared link.

**Initial State:**
- **Full-screen Video Background** - Your boat proposal video playing on loop (you'll upload this)
- **Floating Cloud Card** - Frosted glass "cloud" centered on screen with heavy blur and clay shadows
- **Personalized Question** - "Will you be my Valentine, [Name]?" with the receiver's name from the URL
- **Two Buttons** - A welcoming "YES!" button and a mischievous "No" button

**The Dodging No Button:**
- When hovered or touched, the "No" button instantly teleports to a random spot on screen
- Impossible to click - making "Yes" the only real choice!
- Works on both desktop (hover) and mobile (touch)

**Celebration State (After clicking Yes):**
- **Video Transition** - Boat video fades out, bridge hugging video fades in
- **Romantic Message** - Card text transforms to: *"From the river to the bridge, my heart has always been headed toward you. [Sender] is the luckiest person in the world today. ❤️"*
- Both names personalized from the original URL parameters

---

## Design System

- **Primary Color**: Deep Rose (#f497ad) - buttons, headings, accents
- **Background**: Cotton Candy Pink (#ffcad4)
- **Cards**: Cloud White with heavy blur and clay-style shadows
- **Typography**: Rounded, friendly font (Poppins style)
- **Border Radius**: Extra rounded "blob" shapes (70px on cards, 50px on buttons)
- **Shadows**: 3D clay effect with offset shadows

---

## Video Upload

After implementation, you'll upload your two video files:
1. **Boat Proposal Video** - Plays in initial state
2. **Bridge Hugging Video** - Plays after "Yes" is clicked

