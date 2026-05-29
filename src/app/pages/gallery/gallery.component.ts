import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div class="container header-content">
        <span class="ornament">✦ ✦ ✦</span>
        <h1>हमारी <span>गैलरी</span></h1>
        <p>स्वाद और माहौल की एक झलक</p>
      </div>
    </div>

    <section class="gallery-page section">
      <div class="container">
        <!-- Category Tabs -->
        <div class="gallery-tabs">
          <button *ngFor="let tab of tabs" class="tab-btn" [class.active]="activeTab === tab.key" (click)="activeTab = tab.key">
            {{ tab.emoji }} {{ tab.label }}
          </button>
        </div>

        <!-- Gallery Grid -->
        <div class="gallery-grid">
          <div class="gallery-item" *ngFor="let item of filteredItems; let i = index"
               [class.large]="i % 5 === 0"
               (click)="openItem(item)">
            <div class="gallery-card">
              <div class="gallery-emoji">{{ item.emoji }}</div>
              <div class="gallery-overlay">
                <h3>{{ item.title }}</h3>
                <p>{{ item.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent {
  activeTab = 'सभी';

  tabs = [
    { key: 'सभी', emoji: '🖼️', label: 'सभी' },
    { key: 'व्यंजन', emoji: '🥘', label: 'व्यंजन' },
    { key: 'थाली', emoji: '🍽️', label: 'थाली' },
    { key: 'माहौल', emoji: '🏮', label: 'माहौल' },
    { key: 'मिठाई', emoji: '🍮', label: 'मिठाई' },
  ];

  galleryItems = [
    { emoji: '🍽️', title: 'राजवाड़ा रॉयल थाली', desc: 'शाही थाली की भव्यता', category: 'थाली' },
    { emoji: '🥘', title: 'दाल बाटी चूरमा', desc: 'राजस्थान का असली स्वाद', category: 'व्यंजन' },
    { emoji: '🏮', title: 'रात्रि का माहौल', desc: 'गर्मजोशी से सजा रेस्तराँ', category: 'माहौल' },
    { emoji: '🧆', title: 'पनीर मक्खनी', desc: 'मलाईदार पनीर करी', category: 'व्यंजन' },
    { emoji: '🍮', title: 'घेवर', desc: 'राजस्थानी पारंपरिक मिठाई', category: 'मिठाई' },
    { emoji: '🥛', title: 'केसरी लस्सी', desc: 'ठंडी और मीठी', category: 'व्यंजन' },
    { emoji: '🪑', title: 'दावत का माहौल', desc: 'परिवार के साथ खाने का आनंद', category: 'माहौल' },
    { emoji: '🫓', title: 'तंदूरी रोटी', desc: 'ताज़ी तंदूर से निकली रोटी', category: 'व्यंजन' },
    { emoji: '🍱', title: 'मेवाड़ी थाली', desc: 'पारंपरिक थाली का स्वाद', category: 'थाली' },
    { emoji: '🎊', title: 'उत्सव का माहौल', desc: 'हर मौके पर साथ', category: 'माहौल' },
    { emoji: '🍛', title: 'पालक पनीर', desc: 'हरी पालक और मुलायम पनीर', category: 'व्यंजन' },
    { emoji: '🟡', title: 'बेसन के लड्डू', desc: 'घर जैसे मीठे लड्डू', category: 'मिठाई' },
  ];

  get filteredItems() {
    return this.activeTab === 'सभी'
      ? this.galleryItems
      : this.galleryItems.filter(i => i.category === this.activeTab);
  }

  openItem(item: any) {}
}
