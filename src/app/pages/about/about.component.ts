import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="page-header">
      <div class="container header-content">
        <span class="ornament">✦ ✦ ✦</span>
        <h1>हमारी <span>कहानी</span></h1>
        <p>श्याम भोजनालय की यात्रा</p>
      </div>
    </div>

    <section class="about-page section">
      <div class="container">

        <!-- Story -->
        <div class="story-block">
          <div class="story-emoji">🏮</div>
          <div class="story-text">
            <h2>कैसे शुरू हुआ श्याम भोजनालय?</h2>
            <p>
              सन् 2004 में श्री योगेश धानोतिया जी ने मंदसौर की
              माल गोदान रोड पर एक छोटी सी दुकान से श्याम भोजनालय की शुरुआत की।
              उनका सपना था — शुद्ध, ताज़ा और घर जैसा खाना हर किसी को मिले।
            </p>
            <p>
              आज 20 साल बाद, श्याम भोजनालय मंदसौर का सबसे पसंदीदा
              शाकाहारी भोजनालय बन चुका है।
              वही पुराने नुस्खे, वही मसाले, वही घी — स्वाद में कोई बदलाव नहीं।
            </p>
          </div>
        </div>

        <div class="gold-divider"></div>

        <!-- Values -->
        <div class="section-title">
          <span class="ornament">✦ ✦ ✦</span>
          <h2>हमारे मूल्य</h2>
          <div class="title-divider"><span>🌼</span></div>
        </div>

        <div class="values-grid">
          <div class="value-card" *ngFor="let v of values">
            <div class="value-icon">{{ v.icon }}</div>
            <h3>{{ v.title }}</h3>
            <p>{{ v.desc }}</p>
          </div>
        </div>

        <div class="gold-divider"></div>

        <!-- Team -->
        <div class="section-title">
          <span class="ornament">✦ ✦ ✦</span>
          <h2>हमारी टीम</h2>
        </div>

        <div class="team-grid">
          <div class="team-card" *ngFor="let member of team">
            <div class="team-avatar">{{ member.avatar }}</div>
            <h3>{{ member.name }}</h3>
            <span class="team-role">{{ member.role }}</span>
            <p>{{ member.desc }}</p>
          </div>
        </div>

        <div style="text-align:center; margin-top: 50px;">
          <a routerLink="/booking" class="btn-primary">🪑 हमारे यहाँ आएँ</a>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  values = [
    { icon: '🌿', title: 'शुद्धता', desc: '100% शुद्ध शाकाहारी सामग्री, कोई समझौता नहीं' },
    { icon: '❤️', title: 'प्रेम', desc: 'हर व्यंजन में माँ के हाथों का प्यार' },
    { icon: '🏛️', title: 'परंपरा', desc: 'पुराने मंदसौर के नुस्खे और पारंपरिक तरीके' },
    { icon: '⭐', title: 'गुणवत्ता', desc: 'सर्वोत्तम सामग्री, सर्वोत्तम स्वाद' },
  ];

  team = [
    { avatar: '👨‍💼', name: 'योगेश धानोतिया', role: 'संस्थापक & स्वामी', desc: 'मंदसौर के प्रमुख शाकाहारी भोजनालय के संस्थापक, 20 साल का अनुभव' },
    { avatar: '👩‍🍳', name: 'सुषमा देवी', role: 'मिठाई विशेषज्ञ', desc: 'घेवर और पारंपरिक मिठाइयों की जानकार' },
    { avatar: '👨‍🍳', name: 'मोहन लाल', role: 'तंदूर विशेषज्ञ', desc: 'तंदूरी रोटी और पकवान बनाने में निपुण' },
  ];
}
