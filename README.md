# 💛 Our Time Capsule

A personal website to save our memories, letters, and love — hosted on GitHub Pages.

## Pages

| Page | File | What it does |
|------|------|-------------|
| 🏠 Home | `index.html` | Days-together counter + timeline milestones |
| 📸 Memories | `memories.html` | Photo gallery of our moments |
| 💌 Love Letter | `letter.html` | Envelope reveal + personal letter + reasons I love you |
| 🎮 Couple Quiz | `quiz.html` | 8-question quiz about us |

---

## 📸 How to Add Photos

1. **Drop your image** into the `/images/` folder  
   Example: `images/our-first-date.jpg`

2. **Open `memories.html`** and find a card block like this:

```html
<div class="mem-card">
  <div class="mem-img-wrap">
    <!-- uncomment and edit this line: -->
    <img src="images/your-photo.jpg" alt="Our memory" loading="lazy" />
  </div>
  <div class="mem-info">
    <h3>Title Here</h3>
    <p class="mem-date">Month DD, YYYY</p>
    <p>Your caption here.</p>
  </div>
</div>
```

3. **Duplicate** the block and update the `src`, title, date, and caption.

4. **Commit & push** — GitHub Pages will update automatically.

---

## ✏️ How to Personalise

### Change the start date
Open `js/main.js` and edit:
```js
const START_DATE = new Date('2026-01-16T00:00:00');
```

### Edit the love letter
Open `letter.html` and find the section marked `✏️ EDIT THIS SECTION`.

### Edit quiz questions
Open `quiz.html` and find the `questions` array. Each entry looks like:
```js
{
  q: "Your question here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correct: 1,   // 0 = first option, 1 = second, etc.
  fun: "Fun fact shown after answering"
}
```

### Add timeline milestones
Open `index.html` and copy a `.tl-item` block inside `.timeline`.  
Alternate between `.tl-item` and `.tl-item.tl-right` for the zigzag layout.

---

## 🚀 Hosting on GitHub Pages

1. Create a **public** GitHub repository (e.g. `our-timecapsule`)
2. Upload all these files (keep the folder structure)
3. Go to **Settings → Pages**
4. Set source to `main` branch → `/ (root)`
5. Your site will be live at `https://yourusername.github.io/our-timecapsule`

---

## 📁 File Structure

```
timecapsule/
├── index.html          ← Landing page
├── memories.html       ← Photo gallery
├── letter.html         ← Love letter
├── quiz.html           ← Couples quiz
├── css/
│   └── style.css       ← All styles
├── js/
│   └── main.js         ← Counter + petals
├── images/             ← Add your photos here!
│   └── (your photos)
└── README.md           ← This file
```

---

Made with 💛 — just for the two of us.
