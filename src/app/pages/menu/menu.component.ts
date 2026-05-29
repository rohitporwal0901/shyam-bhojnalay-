import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FirebaseService, MenuItem, MENU_DATA } from '../../services/firebase.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Page Header -->
    <div class="page-header">
      <div class="header-overlay"></div>
      <div class="container header-content">
        <span class="ornament">✦ ✦ ✦</span>
        <h1>हमारा मेन्यू</h1>
        <p>शुद्ध राजस्थानी शाकाहारी व्यंजनों का अनूठा संग्रह</p>
      </div>
    </div>

    <div class="menu-page section">
      <div class="container">

        <!-- Search & Filter Bar -->
        <div class="filter-bar">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input
              type="text"
              placeholder="व्यंजन खोजें..."
              [(ngModel)]="searchQuery"
              class="search-input"
            />
          </div>
          <div class="category-filters">
            <button
              *ngFor="let cat of categories"
              class="cat-btn"
              [class.active]="selectedCategory === cat"
              (click)="selectCategory(cat)"
            >
              {{ getCatEmoji(cat) }} {{ cat }}
            </button>
          </div>
        </div>

        <!-- Special Badge -->
        <div class="veg-banner">
          <div class="veg-badge-big"></div>
          <span>सभी व्यंजन 100% शुद्ध शाकाहारी हैं • शुद्ध देसी घी में बने</span>
        </div>

        <!-- Menu Sections -->
        <div *ngFor="let cat of visibleCategories">
          <div class="category-header">
            <h2>
              <span class="cat-emoji">{{ getCatEmoji(cat) }}</span>
              {{ cat }}
            </h2>
            <div class="cat-divider"></div>
          </div>

          <div class="menu-grid">
            <div class="menu-item-card" *ngFor="let item of getItemsByCategory(cat)" [class.special]="item.isSpecial">
              <div class="item-top">
                <div class="item-emoji">{{ item.emoji || '🍛' }}</div>
                <div class="item-badges">
                  <div class="veg-badge-sm"></div>
                  <span class="special-tag" *ngIf="item.isSpecial">⭐ विशेष</span>
                </div>
              </div>
              <div class="item-info">
                <h3 class="item-name">{{ item.name }}</h3>
                <p class="item-desc">{{ item.description }}</p>
                <div class="item-footer">
                  <span class="item-price">₹{{ item.price }}</span>
                  <button class="order-btn">+ ऑर्डर करें</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- No Results -->
        <div class="no-results" *ngIf="visibleCategories.length === 0">
          <span>🔎</span>
          <h3>कोई व्यंजन नहीं मिला</h3>
          <p>कृपया अलग शब्द से खोजें</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {
  allItems: MenuItem[] = [];
  searchQuery = '';
  selectedCategory = 'सभी';

  categories = ['सभी', 'दाल बाटी', 'थाली', 'नाश्ता', 'मुख्य व्यंजन', 'रोटी/चावल', 'मिठाई', 'पेय'];

  catEmojis: Record<string, string> = {
    'सभी': '🍽️', 'दाल बाटी': '🥘', 'थाली': '🍱',
    'नाश्ता': '🥟', 'मुख्य व्यंजन': '🧆', 'रोटी/चावल': '🫓',
    'मिठाई': '🍮', 'पेय': '🥛'
  };

  getCatEmoji(cat: string): string {
    return this.catEmojis[cat] || '🍛';
  }

  get filteredItems(): MenuItem[] {
    return this.allItems.filter(item => {
      const matchCat = this.selectedCategory === 'सभी' || item.category === this.selectedCategory;
      const q = this.searchQuery.toLowerCase();
      const matchSearch = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }

  get visibleCategories(): string[] {
    const cats = this.selectedCategory === 'सभी'
      ? [...new Set(this.filteredItems.map(i => i.category))]
      : [this.selectedCategory];
    return cats.filter(c => this.filteredItems.some(i => i.category === c));
  }

  getItemsByCategory(cat: string): MenuItem[] {
    return this.filteredItems.filter(i => i.category === cat);
  }

  selectCategory(cat: string) {
    this.selectedCategory = cat;
  }

  ngOnInit() {
    this.allItems = MENU_DATA;
  }
}
