import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">

      <!-- Gold Divider -->
      <div class="footer-divider">
        <span class="divider-feather">🦚</span>
      </div>

      <div class="footer-main">
        <div class="container footer-grid">

          <!-- ===== BRAND ===== -->
          <div class="footer-brand">
            <div class="brand-logo">
              <span class="peacock-logo">🦚</span>
              <div class="brand-title">
                <h3>श्याम भोजनालय</h3>
                <p class="brand-sub">शुद्ध शाकाहारी • मंदसौर, म.प्र.</p>
              </div>
            </div>
            <p class="brand-desc">
              घी की महक, ताज़े मसाले और देसी स्वाद।
              मंदसौर में सर्वश्रेष्ठ शाकाहारी भोजन।
            </p>
            <div class="social-row">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="WhatsApp">💬</a>
              <a href="#" aria-label="YouTube">▶️</a>
            </div>
          </div>

          <!-- ===== QUICK LINKS ===== -->
          <div class="footer-col">
            <h4>त्वरित लिंक</h4>
            <ul>
              <li><a routerLink="/">होम</a></li>
              <li><a routerLink="/menu">मेन्यू</a></li>
              <li><a routerLink="/gallery">गैलरी</a></li>
              <li><a routerLink="/about">हमारी कहानी</a></li>
              <li><a routerLink="/booking">टेबल बुक करें</a></li>
              <li><a routerLink="/contact">संपर्क</a></li>
            </ul>
          </div>

          <!-- ===== CONTACT ===== -->
          <div class="footer-col">
            <h4>हमसे मिलें</h4>
            <div class="contact-list">

              <div class="ci">
                <span class="ci-icon">📍</span>
                <p>No.9, माल गोदान रोड,<br>रेलवे स्टेशन के पास,<br>मंदसौर, म.प्र. - 458001</p>
              </div>

              <div class="ci">
                <span class="ci-icon">📞</span>
                <p><a href="tel:+919752816114">+91 97528 16114</a></p>
              </div>

              <div class="ci">
                <span class="ci-icon">⏰</span>
                <p>सुबह 7 बजे – रात 10 बजे</p>
              </div>

              <div class="ci">
                <span class="ci-icon">👨‍💼</span>
                <p>योगेश धानोतिया</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      <!-- ===== BOTTOM ===== -->
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <span>🦚 © 2024 श्याम भोजनालय • सर्वाधिकार सुरक्षित</span>
          <span class="made-with">❤️ शुद्ध शाकाहारी भोजन</span>
        </div>
      </div>

    </footer>
  `,
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {}
