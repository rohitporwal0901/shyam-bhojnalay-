import { Component, OnInit, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MENU_DATA, MenuItem } from '../../services/firebase.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <!-- ===== HERO SECTION ===== -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-overlay"></div>
      <div class="hero-pankh"></div>

      <div class="container hero-inner">
        <!-- LEFT: Text Content -->
        <div class="hero-content">
          <div class="hero-badge">
            <span class="pankh-icon">🦚</span>
            शुद्ध शाकाहारी • मंदसौर, म.प्र.
          </div>

          <h1 class="hero-title">
            <span class="title-small">आपके शहर का</span>
            <span class="title-main">सबसे स्वादिष्ट</span>
            <span class="title-gold">भोजनालय</span>
          </h1>

          <p class="hero-desc">
            देसी घी, ताज़े मसाले और माँ के हाथों का प्यार —
            श्याम भोजनालय में हर थाली एक यादगार अनुभव है।
          </p>

          <div class="hero-highlights">
            <span class="highlight-tag">🌿 100% शाकाहारी</span>
            <span class="highlight-tag">🧈 देसी घी</span>
            <span class="highlight-tag">🌾 ताज़ी सामग्री</span>
          </div>

          <div class="hero-actions">
            <a routerLink="/menu" class="btn-primary hero-btn">📋 मेन्यू देखें</a>
            <a routerLink="/booking" class="btn-glass-hero">🪑 टेबल बुक करें</a>
          </div>

          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-num">20+</span>
              <span class="stat-lbl">वर्षों का<br>अनुभव</span>
            </div>
            <div class="stat-divider">🦚</div>
            <div class="stat-item">
              <span class="stat-num">500+</span>
              <span class="stat-lbl">खुश<br>ग्राहक</span>
            </div>
            <div class="stat-divider">🦚</div>
            <div class="stat-item">
              <span class="stat-num">50+</span>
              <span class="stat-lbl">व्यंजन</span>
            </div>
          </div>
        </div>

        <!-- RIGHT: Food Visual -->
        <div class="hero-visual">
          <div class="food-showcase">
            <div class="food-ring food-ring-outer"></div>
            <div class="food-ring food-ring-middle"></div>
            <div class="food-img-wrap">
              <img src="/food-hero.png" alt="श्याम भोजनालय थाली" class="food-img" />
            </div>
            <div class="food-badge top-left">🥘 दाल बाटी</div>
            <div class="food-badge top-right">🧆 पनीर मक्खनी</div>
            <div class="food-badge bottom-left">🍮 घेवर</div>
            <div class="food-badge bottom-right">🥛 लस्सी</div>
          </div>
        </div>
      </div>

      <!-- Bottom Scroll Hint -->
      <div class="hero-scroll">
        <div class="scroll-line"></div>
        <span>स्क्रॉल करें</span>
      </div>
    </section>

    <!-- ===== MARQUEE ===== -->
    <div class="marquee-strip">
      <div class="marquee-inner">
        <span *ngFor="let item of marqueeItems">{{ item }}</span>
        <span *ngFor="let item of marqueeItems">{{ item }}</span>
      </div>
    </div>

    <!-- ===== WHY US ===== -->
    <section class="features section">
      <div class="container">
        <div class="section-title">
          <span class="ornament">🦚 ✦ 🦚</span>
          <h2>हम क्यों खास हैं?</h2>
          <p>मंदसौर में सर्वश्रेष्ठ शाकाहारी भोजन का अनुभव</p>
          <div class="title-divider"><span>🌼</span></div>
        </div>
        <div class="features-grid">
          <div class="feature-card" *ngFor="let f of features; let i = index" [style.animation-delay]="(i * 0.1) + 's'">
            <div class="feature-icon">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== TODAY'S SPECIAL ===== -->
    <section class="specials-section">
      <div class="specials-bg"></div>
      <div class="container specials-wrap">
        <div class="section-title">
          <span class="ornament" style="color:#C9A84C;">🦚 ✦ 🦚</span>
          <h2 style="color:#C9A84C;">आज का विशेष</h2>
          <p style="color:rgba(255,255,255,0.7);">हमारे सिग्नेचर व्यंजन जो रोज़ बनते हैं</p>
          <div class="title-divider"><span>🌸</span></div>
        </div>
        <div class="specials-grid">
          <div class="special-card" *ngFor="let dish of specialDishes">
            <div class="special-icon">{{ dish.emoji }}</div>
            <div class="special-body">
              <div class="veg-dot"></div>
              <h3>{{ dish.name }}</h3>
              <p>{{ dish.description }}</p>
              <div class="special-footer">
                <span class="price">₹{{ dish.price }}</span>
                <a routerLink="/menu" class="order-link">ऑर्डर →</a>
              </div>
            </div>
          </div>
        </div>
        <div class="specials-cta">
          <a routerLink="/menu" class="btn-primary">पूरा मेन्यू देखें →</a>
        </div>
      </div>
    </section>

    <!-- ===== ADDRESS BANNER ===== -->
    <section class="address-banner">
      <div class="container address-inner">
        <div class="address-item">
          <span class="addr-icon">📍</span>
          <div>
            <h4>हमारा पता</h4>
            <p>No.9, माल गोदान रोड, रेलवे स्टेशन के पास,<br>मंदसौर, मध्य प्रदेश - 458001</p>
          </div>
        </div>
        <div class="address-divider"></div>
        <div class="address-item">
          <span class="addr-icon">📞</span>
          <div>
            <h4>संपर्क करें</h4>
            <p><a href="tel:+911234567890">+91 12345 67890</a></p>
          </div>
        </div>
        <div class="address-divider"></div>
        <div class="address-item">
          <span class="addr-icon">⏰</span>
          <div>
            <h4>खुलने का समय</h4>
            <p>सुबह 7 बजे – रात 10 बजे<br>सभी दिन</p>
          </div>
        </div>
        <div class="address-divider"></div>
        <div class="address-item">
          <span class="addr-icon">👨‍💼</span>
          <div>
            <h4>स्वामी</h4>
            <p>योगेश धानोतिया</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== TESTIMONIALS ===== -->
    <section class="testimonials section">
      <div class="container">
        <div class="section-title">
          <span class="ornament">🦚 ✦ 🦚</span>
          <h2>ग्राहकों की राय</h2>
          <p>मंदसौर वाले क्या कहते हैं</p>
          <div class="title-divider"><span>⭐</span></div>
        </div>
        <div class="testimonials-grid">
          <div class="testimonial-card" *ngFor="let t of testimonials">
            <div class="quote-mark">"</div>
            <div class="stars">⭐⭐⭐⭐⭐</div>
            <p class="t-text">{{ t.text }}</p>
            <div class="t-author">
              <span class="t-avatar">{{ t.avatar }}</span>
              <div>
                <strong>{{ t.name }}</strong>
                <small>{{ t.city }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== CTA ===== -->
    <section class="cta-section">
      <div class="cta-bg"></div>
      <div class="container cta-inner">
        <div class="cta-peacock">🦚</div>
        <h2>आज ही श्याम भोजनालय आएँ!</h2>
        <p>मंदसौर में सर्वश्रेष्ठ शाकाहारी भोजन का अनुभव लें।<br>योगेश धानोतिया आपका स्वागत करते हैं।</p>
        <div class="cta-buttons">
          <a routerLink="/booking" class="btn-primary">🪑 टेबल बुक करें</a>
          <a routerLink="/contact" class="btn-glass-cta">📞 संपर्क करें</a>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  specialDishes: MenuItem[] = [];

  marqueeItems = [
    '🦚 श्याम भोजनालय', '🥘 दाल बाटी चूरमा', '🍽️ रॉयल थाली',
    '🧆 पनीर मक्खनी', '🍮 घेवर मिठाई', '🥛 ठंडी लस्सी',
    '🥟 कुरकुरी कचौरी', '☕ मसाला चाय', '🫓 देसी घी रोटी',
    '📍 मंदसौर, म.प्र.', '🌿 100% शाकाहारी'
  ];

  features = [
    { icon: '🌿', title: 'शुद्ध शाकाहारी', desc: '100% शुद्ध शाकाहारी भोजन। बिना अंडे और मांस के।' },
    { icon: '🧈', title: 'देसी घी', desc: 'असली देसी गाय के घी में बने व्यंजन।' },
    { icon: '🌾', title: 'ताज़ी सामग्री', desc: 'रोज़ सुबह ताज़ी सब्ज़ियाँ और मसाले लाए जाते हैं।' },
    { icon: '👨‍🍳', title: 'अनुभवी रसोइये', desc: '20 साल के अनुभव से हर व्यंजन परफेक्ट बनता है।' },
    { icon: '🏡', title: 'घर का माहौल', desc: 'परिवार के साथ आरामदायक भोजन का आनंद।' },
    { icon: '💰', title: 'सस्ती कीमत', desc: 'बेहतरीन स्वाद, बिल्कुल सही दामों पर।' },
  ];

  testimonials = [
    { text: 'मंदसौर में इतना अच्छा खाना कहीं नहीं मिला! दाल बाटी चूरमा बहुत लाजवाब था।', name: 'सुरेश पटेल', city: 'मंदसौर', avatar: '👨' },
    { text: 'योगेश भाई का भोजनालय सच में सबसे अच्छा है। थाली में हर चीज़ स्वादिष्ट थी।', name: 'प्रिया शर्मा', city: 'मंदसौर', avatar: '👩' },
    { text: 'रेलवे स्टेशन के पास बहुत अच्छी जगह है। परिवार के साथ ज़रूर जाएँ!', name: 'रमेश गुप्ता', city: 'रतलाम', avatar: '👨' },
  ];

  ngOnInit() {
    this.specialDishes = MENU_DATA.filter(m => m.isSpecial).slice(0, 4);
  }
}
