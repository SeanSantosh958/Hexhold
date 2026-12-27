# Hexhold

A free online board game about settling an island, for up to 6 players. No download, and no account needed.

**[Play it here](https://hexhold.lovable.app)**

![Hexhold main menu](docs/home.png)

## Why it exists

My friends and I wanted to play Catan online, but we couldn't find a free version that supported more than 4 players. So I had one made.

## Made entirely with AI

I didn't write the code. **Claude** wrote it, and **[Lovable](https://lovable.dev)** runs the website, database and sign-in.

My part was deciding what the game needed, playing it, and asking for changes. The updates below came from that.

## What it has

- 2 to 6 players, joining by link or 4-letter code
- Bots on Easy, Normal and Hard
- Four maps, with tiles you can reshuffle
- Choose the points needed to win (5 to 20) and a turn timer
- 21 characters that change how your buildings look
- 8 map looks, and each player picks their own
- Friends list and a wins board
- Pass and play on one device

Everything is free. Some characters cost coins, which you earn by winning games. You can't buy coins with money.

## How it grew

### Version 1: a playable game (Nov 9, 2026)
It started as a page inside Claude, but friends could only join if I invited them by email. So it became a real website that anyone could open. It had rooms with invite links, your own name and colour, and four maps. It only went up to **4 players**.

### 6 players (Nov 10)
- **Up to 6 players**, which was the whole point
- Choose the points needed to win, and add a turn timer
- Clearer dice, turn bar and development cards
- Bank stacks that show what's left
- A new ocean look

### Sound and zoom (Nov 12)
- The game fits on one screen, so the log no longer makes you scroll
- Zoom and drag the map
- Cards fly from the tiles to your hand
- Different sounds for your turn, dice, cards, discarding and the robber

### Characters (Nov 12)
- 8 characters, from igloos to wizard towers to rockets
- Black as a player colour

### Accounts and store (Nov 14)
- New main menu
- Google sign-in, which is optional
- 100 coins for each online win, and 7 new characters to spend them on

### New layout and bots (Nov 15)
- Three-panel game screen, with the board in the middle
- Loading screens, smoother animations and confetti when someone wins
- The room page fits on one screen, and the map animates when it changes
- **Bots** with three difficulty levels
- Friends list and wins board
- Hidden victory points: everyone sees `4`, but you see `4 (5)`

### Trading and looks (Nov 22)
- Trade by tapping cards instead of using + and – buttons
- See who is giving and who is getting in every trade
- Pictures on trade cards and build costs
- 6 free anime-style characters and 8 map looks
- New knight sounds

We also checked that the dice are fair. The game rolls two separate six-sided dice and adds them, so a 7 comes up most often, like in real life.

## Built with

JavaScript, CSS, TypeScript and Supabase, hosted on Lovable.

The game itself is in `public/hexhold/`. `game.js` is what runs, and the `extras` files are the updates that were added to it.

## Good to know

This is a game for friends, not for serious competition. Someone with coding skills could cheat.

Hexhold is a fan project. It isn't made by, connected to, or approved by the makers of CATAN.
