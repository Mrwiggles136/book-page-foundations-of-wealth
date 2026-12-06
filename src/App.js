import { useEffect } from 'react';
import './App.css';

const PRICE = '$14.99';
const BUY_URL =
  process.env.REACT_APP_DOWNLOAD_URL ||
  'https://www.paypal.com/ncp/payment/MBDYH2EYWKPCL';
const IMG = process.env.PUBLIC_URL;
const EMAIL = 'organicly.us@gmail.com';

const FAQS = [
  {
    q: 'What do I get?',
    a: 'Foundations of Wealth is a digital ebook. There is nothing shipped: you download it right after you pay.',
  },
  {
    q: 'How do I get it after I pay?',
    a: `You pay securely through PayPal with the Buy Now button. Right after payment, you're taken to a page where you can download the book. If the download doesn't arrive or won't open, email ${EMAIL} and we'll send it again right away.`,
  },
  {
    q: 'Who is this book for?',
    a: "Personal finance beginners who want a clear, practical plan: people just starting to save, families planning for the future, and anyone living paycheck to paycheck who's ready to change that. If you already manage a detailed investment portfolio, this book is probably too basic for you.",
  },
  {
    q: 'Is this financial advice?',
    a: "No. This book is general financial education. It doesn't know your income, debts, goals or situation, so it can't tell you what's right for you specifically. The author is not a licensed financial advisor. For decisions about investing, taxes, insurance or legal matters, talk to a licensed professional.",
  },
  {
    q: "How do I know it's right for me before I buy?",
    a: `Read the topics above, and if you're still not sure, email ${EMAIL} with your question. Dee replies personally. Because it's an instant digital download, all sales are final.`,
  },
];

// Free checklist signup (MailerLite). The script loads after the page is on screen,
// so it finds the form box and fills it in.
function ChecklistSignup() {
  useEffect(() => {
    if (window.ml) return;
    (function (w, d, e, u, f, l, n) {
      w[f] = w[f] || function () { (w[f].q = w[f].q || []).push(arguments); };
      l = d.createElement(e); l.async = 1; l.src = u;
      n = d.getElementsByTagName(e)[0]; n.parentNode.insertBefore(l, n);
    })(window, document, 'script', 'https://assets.mailerlite.com/js/universal.js', 'ml');
    window.ml('account', '2851412');
  }, []);
  return (
    <section className="details signup" id="free-checklist">
      <h2>Free: The New Year Money Reset Checklist</h2>
      <p>
        A one-page, 7-step checklist to get clear on your money in about an hour. Enter your email
        and it comes straight to your inbox.
      </p>
      <div className="ml-embedded" data-form="azRI5k"></div>
    </section>
  );
}

function BuyButton() {
  return (
    <div className="buy">
      <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="btn primary">
        Buy Now — {PRICE}
      </a>
      <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="download">
        Digital download · Instant access
      </a>
      <p className="terms">
        You're taken to a download page right after payment. All sales are final.
        Download trouble? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and we'll resend it.
      </p>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <main className="page">
        <section className="hero">
          <div className="cover">
            <picture>
              <source
                type="image/webp"
                srcSet={`${IMG}/foundations-of-wealth-cover-760.webp 760w, ${IMG}/foundations-of-wealth-cover-1200.webp 1200w`}
                sizes="(max-width: 820px) 100vw, 560px"
              />
              <img
                src={`${IMG}/foundations-of-wealth-cover-1200.jpg`}
                width="1200"
                height="800"
                fetchpriority="high"
                alt="Foundations of Wealth by Dee Gee: book cover with gold coins and a rising arrow, front, spine and back"
              />
            </picture>
          </div>

          <div className="pitch">
            <p className="eyebrow">By Dee Gee</p>
            <h1>Foundations of Wealth</h1>
            <p className="strap">Building Financial Wisdom for a Prosperous Life</p>
            <p className="lead">
              Stop wondering if you're doing the right thing with your money. This book gives you
              clear, practical steps that turn your income into lasting wealth and security.
            </p>
            <ul className="bullets">
              <li>Master the mindset of wealth creation</li>
              <li>Learn how to grow and protect your assets</li>
              <li>Build habits for long-term financial success</li>
              <li>Create a legacy of generational wealth</li>
            </ul>
            <BuyButton />
          </div>
        </section>

        <section className="details">
          <h2>Why This Book Matters</h2>
          <p>
            A compassionate, no-fluff guide with action plans you can start using today to build a
            secure financial future for you and your family.
          </p>
        </section>

        <section className="details">
          <h2>What You'll Learn in Foundations of Wealth</h2>
          <ul className="bullets">
            <li><strong>The wealth mindset:</strong> how to think about money so your income starts working for you.</li>
            <li><strong>Growing your money:</strong> the basics of saving and investing for the long term.</li>
            <li><strong>Protecting what you build:</strong> keeping your hard-earned assets safe.</li>
            <li><strong>Everyday money habits:</strong> simple routines that lead to lasting financial success.</li>
            <li><strong>Generational wealth:</strong> how to build a legacy for your family.</li>
          </ul>
        </section>

        <section className="details">
          <h2>Who This Book Is For</h2>
          <p>
            Foundations of Wealth is a personal finance book for beginners and anyone who wants a clear
            plan for their money: people starting to save, families planning for the future, and
            anyone ready to move from living paycheck to paycheck toward financial freedom.
          </p>
        </section>

        <ChecklistSignup />

        <section className="author">
          <h2>About the Author</h2>
          <p>
            <strong>Dee Gee</strong> is a financial educator and entrepreneur dedicated to helping
            people achieve financial independence and build wealth for generations.
          </p>
        </section>

        <section className="details faq">
          <h2>Frequently Asked Questions</h2>
          {FAQS.map(({ q, a }) => (
            <div className="faq-item" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </section>

        <section className="closing">
          <h2>Take Control of Your Financial Future Today</h2>
          <BuyButton />
        </section>
      </main>

      <footer className="footer">
        <p className="disclaimer">
          <strong>Disclaimer:</strong> Foundations of Wealth and everything on this page are for
          general educational purposes only. They are not financial, investment, tax or legal
          advice, and they don't take your personal situation into account. The author is not a
          licensed financial advisor. Every financial decision involves risk, including the possible
          loss of money, and no particular result is promised or guaranteed. Before making decisions
          about investing, debt, insurance, taxes or estate planning, consider speaking with a
          licensed professional who can look at your full situation.
        </p>
        <p>
          Questions? <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · P.O. Box 34675, Milwaukee, WI 53223
        </p>
        <p>© {new Date().getFullYear()} Dee Gee · Foundations of Wealth</p>
      </footer>
    </div>
  );
}

export default App;
