import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="page-header">
      <div class="container header-content">
        <span class="ornament">✦ ✦ ✦</span>
        <h1>हमसे <span>संपर्क करें</span></h1>
        <p>हम आपकी सेवा के लिए सदा तत्पर हैं</p>
      </div>
    </div>

    <section class="contact-page section">
      <div class="container">
        <div class="contact-grid">

          <!-- Contact Info -->
          <div class="contact-info-panel">
            <h2>हमसे मिलें</h2>
            <p class="panel-desc">
              कोई भी सवाल हो, बुकिंग करनी हो या फीडबैक देना हो —
              हम यहाँ हैं!
            </p>

            <div class="info-cards">
              <div class="info-card" *ngFor="let info of contactInfo">
                <span class="info-icon">{{ info.icon }}</span>
                <div>
                  <h4>{{ info.label }}</h4>
                  <p>{{ info.value }}</p>
                </div>
              </div>
            </div>

            <div class="social-section">
              <h4>हमें फॉलो करें</h4>
              <div class="socials">
                <a href="#" class="social-link">📘 Facebook</a>
                <a href="#" class="social-link">📷 Instagram</a>
                <a href="#" class="social-link">💬 WhatsApp</a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="contact-form-panel">
            <h2>संदेश भेजें</h2>

            <div *ngIf="submitted" class="success-msg">
              ✅ आपका संदेश मिल गया! हम जल्द ही आपसे संपर्क करेंगे।
            </div>

            <form (ngSubmit)="onSubmit()" *ngIf="!submitted">
              <div class="form-group">
                <label>आपका नाम *</label>
                <input type="text" [(ngModel)]="form.name" name="name" required placeholder="अपना नाम लिखें" />
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>फोन नंबर *</label>
                  <input type="tel" [(ngModel)]="form.phone" name="phone" required placeholder="+91 XXXXX XXXXX" />
                </div>
                <div class="form-group">
                  <label>ईमेल</label>
                  <input type="email" [(ngModel)]="form.email" name="email" placeholder="email@example.com" />
                </div>
              </div>
              <div class="form-group">
                <label>विषय</label>
                <select [(ngModel)]="form.subject" name="subject">
                  <option value="">विषय चुनें</option>
                  <option>टेबल बुकिंग</option>
                  <option>मेन्यू की जानकारी</option>
                  <option>फीडबैक</option>
                  <option>शिकायत</option>
                  <option>अन्य</option>
                </select>
              </div>
              <div class="form-group">
                <label>संदेश *</label>
                <textarea [(ngModel)]="form.message" name="message" required rows="4" placeholder="अपना संदेश यहाँ लिखें..."></textarea>
              </div>
              <button type="submit" class="btn-primary submit-btn">📤 संदेश भेजें</button>
            </form>
          </div>
        </div>

        <!-- Map Placeholder -->
        <div class="map-section">
          <h3>हमारा पता</h3>
          <div class="map-placeholder">
            <span class="map-pin">📍</span>
            <div>
              <h4>श्याम भोजनालय</h4>
              <p>No.9, माल गोदान रोड, रेलवे स्टेशन के पास,<br>मंदसौर, मध्य प्रदेश - 458001</p>
              <p style="margin-top:6px; font-size:0.85rem; color:#6B5A3A;">👨‍💼 स्वामी: योगेश धानोतिया</p>
              <a href="https://maps.google.com?q=Mandsaur+Railway+Station" target="_blank" class="btn-outline" style="display:inline-flex; margin-top:12px;">🗺️ Google Maps पर देखें</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  submitted = false;

  form = {
    name: '', phone: '', email: '', subject: '', message: ''
  };

  contactInfo = [
    { icon: '📍', label: 'पता', value: 'No.9, माल गोदान रोड, रेलवे स्टेशन के पास, मंदसौर, मध्य प्रदेश - 458001' },
    { icon: '📞', label: 'फोन', value: '+91 12345 67890' },
    { icon: '⏰', label: 'समय', value: 'सुबह 7 बजे - रात 10 बजे (सभी दिन)' },
    { icon: '👨‍💼', label: 'स्वामी', value: 'योगेश धानोतिया' },
  ];

  onSubmit() {
    if (this.form.name && this.form.phone && this.form.message) {
      this.submitted = true;
    }
  }
}
