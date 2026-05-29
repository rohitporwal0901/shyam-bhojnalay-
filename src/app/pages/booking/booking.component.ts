import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FirebaseService, Booking } from '../../services/firebase.service';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="page-header">
      <div class="container header-content">
        <span class="ornament">✦ ✦ ✦</span>
        <h1>टेबल <span>बुक करें</span></h1>
        <p>अपनी पसंदीदा तारीख और समय चुनें</p>
      </div>
    </div>

    <section class="booking-page section">
      <div class="container">
        <div class="booking-layout">

          <!-- Booking Form -->
          <div class="booking-form-card">
            <div class="form-header">
              <span class="form-icon">🪑</span>
              <div>
                <h2>आरक्षण फॉर्म</h2>
                <p>सभी * चिह्नित जानकारी अनिवार्य है</p>
              </div>
            </div>

            <div *ngIf="bookingDone" class="booking-success">
              <div class="success-icon">🎉</div>
              <h3>बुकिंग हो गई!</h3>
              <p>{{ booking.name }} जी, आपकी बुकिंग {{ booking.date }} को {{ booking.time }} बजे {{ booking.guests }} लोगों के लिए कन्फर्म है।</p>
              <p class="wa-note">📱 WhatsApp पर योगेश जी को सूचना भेजी जा रही है...</p>
              <button (click)="resetForm()" class="btn-outline" style="margin-top:16px;">नई बुकिंग करें</button>
            </div>

            <form (ngSubmit)="onBook()" *ngIf="!bookingDone">
              <div class="form-grid">
                <div class="form-group">
                  <label>आपका नाम *</label>
                  <input type="text" [(ngModel)]="booking.name" name="name" required placeholder="अपना पूरा नाम लिखें" />
                </div>
                <div class="form-group">
                  <label>फोन नंबर *</label>
                  <input type="tel" [(ngModel)]="booking.phone" name="phone" required placeholder="+91 XXXXX XXXXX" />
                </div>
                <div class="form-group">
                  <label>तारीख *</label>
                  <input type="date" [(ngModel)]="booking.date" name="date" required [min]="today" />
                </div>
                <div class="form-group">
                  <label>समय *</label>
                  <select [(ngModel)]="booking.time" name="time" required>
                    <option value="">समय चुनें</option>
                    <option *ngFor="let t of timeSlots">{{ t }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>मेहमानों की संख्या *</label>
                  <div class="guest-counter">
                    <button type="button" (click)="changeGuests(-1)" [disabled]="booking.guests <= 1">−</button>
                    <span>{{ booking.guests }}</span>
                    <button type="button" (click)="changeGuests(1)" [disabled]="booking.guests >= 20">+</button>
                  </div>
                </div>
                <div class="form-group">
                  <label>विशेष अवसर</label>
                  <select [(ngModel)]="booking.message" name="occasion">
                    <option value="">कोई विशेष अवसर?</option>
                    <option>जन्मदिन</option>
                    <option>सालगिरह</option>
                    <option>व्यापारिक भोज</option>
                    <option>पारिवारिक मिलन</option>
                    <option>अन्य</option>
                  </select>
                </div>
              </div>

              <div class="form-group full-width">
                <label>विशेष निर्देश</label>
                <textarea [(ngModel)]="booking.extraNote" name="note" rows="3" placeholder="कोई विशेष आवश्यकता? (जैसे व्हीलचेयर, हाई चेयर, आदि)"></textarea>
              </div>

              <div class="booking-policy">
                <span>ℹ️</span>
                <p>बुकिंग की पुष्टि SMS और WhatsApp पर होगी। निर्धारित समय से 15 मिनट पहले पहुँचें।</p>
              </div>

              <button type="submit" class="btn-primary book-submit-btn" [disabled]="loading">
                <span *ngIf="!loading">🪑 बुकिंग कन्फर्म करें</span>
                <span *ngIf="loading">⏳ प्रतीक्षा करें...</span>
              </button>
            </form>
          </div>

          <!-- Info Sidebar -->
          <div class="booking-sidebar">
            <div class="sidebar-card">
              <h3>🕐 खुलने का समय</h3>
              <div class="time-slots-info">
                <div class="time-row"><span>सुबह नाश्ता</span><span>7:00 - 10:30 बजे</span></div>
                <div class="time-row"><span>दोपहर का भोजन</span><span>11:00 - 3:30 बजे</span></div>
                <div class="time-row"><span>शाम का नाश्ता</span><span>4:00 - 6:30 बजे</span></div>
                <div class="time-row"><span>रात का भोजन</span><span>7:00 - 10:00 बजे</span></div>
              </div>
            </div>

            <div class="sidebar-card special-offers">
              <h3>🎁 विशेष ऑफर</h3>
              <ul>
                <li>🎂 जन्मदिन पर मिठाई मुफ़्त</li>
                <li>💑 सालगिरह पर 10% छूट</li>
                <li>👨‍👩‍👧‍👦 10+ लोगों के लिए विशेष थाली</li>
                <li>🌅 सुबह 8 बजे से पहले 15% छूट</li>
              </ul>
            </div>

            <div class="sidebar-card">
              <h3>📞 तुरंत बुकिंग</h3>
              <p>फोन पर बात करना चाहते हैं?</p>
              <a href="tel:+919752816114" class="phone-btn">📞 +91 97528 16114</a>
              <a href="https://wa.me/919752816114" class="whatsapp-btn">💬 WhatsApp करें</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent {
  bookingDone = false;
  loading = false;
  today = new Date().toISOString().split('T')[0];

  booking: any = {
    name: '', phone: '', date: '', time: '', guests: 2, message: '', extraNote: ''
  };

  timeSlots = [
    '7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ];

  // Owner WhatsApp number
  private ownerPhone = '919752816114';

  constructor(private firebaseService: FirebaseService) {}

  changeGuests(delta: number) {
    this.booking.guests = Math.max(1, Math.min(20, this.booking.guests + delta));
  }

  async onBook() {
    if (!this.booking.name || !this.booking.phone || !this.booking.date || !this.booking.time) return;
    this.loading = true;
    try {
      await this.firebaseService.saveBooking({
        name: this.booking.name,
        phone: this.booking.phone,
        date: this.booking.date,
        time: this.booking.time,
        guests: this.booking.guests,
        message: this.booking.message || this.booking.extraNote
      });
      this.bookingDone = true;
      // Send WhatsApp notification to owner
      this.sendWhatsAppToOwner();
    } finally {
      this.loading = false;
    }
  }

  sendWhatsAppToOwner() {
    const occasion = this.booking.message ? `\n🎊 अवसर: ${this.booking.message}` : '';
    const note = this.booking.extraNote ? `\n📝 विशेष निर्देश: ${this.booking.extraNote}` : '';

    const msg =
      `🦚 *श्याम भोजनालय - नई बुकिंग* 🦚\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `👤 *नाम:* ${this.booking.name}\n` +
      `📞 *फोन:* ${this.booking.phone}\n` +
      `📅 *तारीख:* ${this.booking.date}\n` +
      `⏰ *समय:* ${this.booking.time}\n` +
      `👥 *मेहमान:* ${this.booking.guests} लोग` +
      occasion +
      note +
      `\n━━━━━━━━━━━━━━━━━━━━\n` +
      `📍 No.9, माल गोदान रोड, मंदसौर`;

    const url = `https://wa.me/${this.ownerPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  }

  resetForm() {
    this.bookingDone = false;
    this.booking = { name: '', phone: '', date: '', time: '', guests: 2, message: '', extraNote: '' };
  }
}
