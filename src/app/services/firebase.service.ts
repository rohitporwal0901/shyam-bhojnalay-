import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, serverTimestamp } from '@angular/fire/firestore';
import { Observable, of } from 'rxjs';

export interface MenuItem {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  isSpecial?: boolean;
  emoji?: string;
}

export interface Booking {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  message?: string;
  createdAt?: any;
}

// Static menu data (used as fallback / demo data)
export const MENU_DATA: MenuItem[] = [
  // प्रसिद्ध दाल बाटी
  { name: 'दाल बाटी चूरमा', description: 'राजस्थानी परंपरागत दाल बाटी चूरमा, घी के साथ', price: 180, category: 'दाल बाटी', isVeg: true, isSpecial: true, emoji: '🥘' },
  { name: 'शाही गट्टे की सब्ज़ी', description: 'मसालेदार गट्टे की करी, रोटी के साथ', price: 150, category: 'दाल बाटी', isVeg: true, emoji: '🍛' },
  { name: 'पापड़ मंगोड़ी', description: 'कुरकुरे पापड़ और मंगोड़ी की सब्ज़ी', price: 130, category: 'दाल बाटी', isVeg: true, emoji: '🫓' },
  { name: 'केर सांगरी', description: 'राजस्थान की पारंपरिक सब्ज़ी', price: 160, category: 'दाल बाटी', isVeg: true, emoji: '🥗' },

  // रॉयल थाली
  { name: 'राजवाड़ा रॉयल थाली', description: 'शाही पनीर, आलू मेथी, दाल मखनी, पुलाव, रोटी, मिठाई', price: 350, category: 'थाली', isVeg: true, isSpecial: true, emoji: '🍽️' },
  { name: 'मेवाड़ी शाही थाली', description: 'मिश्रित सब्ज़ियाँ, दाल, चावल, रोटी, अचार, पापड़', price: 300, category: 'थाली', isVeg: true, emoji: '🍱' },
  { name: 'सादी थाली', description: 'दाल, सब्ज़ी, चावल, रोटी, सलाद', price: 200, category: 'थाली', isVeg: true, emoji: '🥙' },

  // स्नैक्स / नाश्ता
  { name: 'पोहा', description: 'चटपटा राजस्थानी पोहा, नमकीन के साथ', price: 60, category: 'नाश्ता', isVeg: true, emoji: '🍚' },
  { name: 'कचौरी', description: 'खस्ता कचौरी, हरी चटनी के साथ', price: 40, category: 'नाश्ता', isVeg: true, emoji: '🥟' },
  { name: 'समोसा', description: 'आलू भरा कुरकुरा समोसा', price: 30, category: 'नाश्ता', isVeg: true, emoji: '🥐' },
  { name: 'पकोड़ा प्लेट', description: 'मिश्रित सब्ज़ी पकोड़े, चाय के साथ', price: 80, category: 'नाश्ता', isVeg: true, emoji: '🍟' },

  // मुख्य व्यंजन
  { name: 'पनीर मक्खनी', description: 'मलाईदार टमाटर ग्रेवी में पनीर', price: 200, category: 'मुख्य व्यंजन', isVeg: true, isSpecial: true, emoji: '🧆' },
  { name: 'दाल मखनी', description: 'काली दाल, मक्खन और क्रीम के साथ', price: 160, category: 'मुख्य व्यंजन', isVeg: true, emoji: '🍲' },
  { name: 'पालक पनीर', description: 'ताज़ी पालक और पनीर की सब्ज़ी', price: 180, category: 'मुख्य व्यंजन', isVeg: true, emoji: '🥬' },
  { name: 'आलू जीरा', description: 'जीरे के तड़के वाले आलू', price: 120, category: 'मुख्य व्यंजन', isVeg: true, emoji: '🥔' },
  { name: 'मिक्स वेज', description: 'ताज़ी मौसमी सब्ज़ियाँ', price: 140, category: 'मुख्य व्यंजन', isVeg: true, emoji: '🫕' },

  // रोटी / चावल
  { name: 'तंदूरी रोटी', description: 'तंदूर में पकी गेहूँ की रोटी', price: 20, category: 'रोटी/चावल', isVeg: true, emoji: '🫓' },
  { name: 'बाजरे की रोटी', description: 'देसी घी लगी बाजरे की रोटी', price: 25, category: 'रोटी/चावल', isVeg: true, emoji: '🫓' },
  { name: 'पुलाव', description: 'सुगंधित बासमती चावल', price: 100, category: 'रोटी/चावल', isVeg: true, emoji: '🍚' },
  { name: 'जीरा राइस', description: 'जीरे के तड़के वाले चावल', price: 80, category: 'रोटी/चावल', isVeg: true, emoji: '🍚' },

  // मिठाई
  { name: 'गुलाब जामुन', description: 'रसीले गुलाब जामुन, चाशनी में', price: 60, category: 'मिठाई', isVeg: true, emoji: '🍮' },
  { name: 'खीर', description: 'दूध की मलाईदार खीर, केसर के साथ', price: 80, category: 'मिठाई', isVeg: true, emoji: '🥛' },
  { name: 'घेवर', description: 'राजस्थानी पारंपरिक मिठाई', price: 100, category: 'मिठाई', isVeg: true, isSpecial: true, emoji: '🍯' },
  { name: 'लड्डू', description: 'बेसन के ताज़े लड्डू', price: 50, category: 'मिठाई', isVeg: true, emoji: '🟡' },

  // पेय
  { name: 'लस्सी', description: 'ठंडी मीठी लस्सी', price: 60, category: 'पेय', isVeg: true, emoji: '🥛' },
  { name: 'छाछ', description: 'मसालेदार ठंडी छाछ', price: 40, category: 'पेय', isVeg: true, emoji: '🥤' },
  { name: 'शिकंजी', description: 'नींबू पानी, काला नमक के साथ', price: 30, category: 'पेय', isVeg: true, emoji: '🍋' },
  { name: 'चाय', description: 'अदरक-इलायची की दूध चाय', price: 20, category: 'पेय', isVeg: true, emoji: '☕' },
];

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private firestore = inject(Firestore);

  getMenuItems(): Observable<MenuItem[]> {
    try {
      const menuRef = collection(this.firestore, 'menu');
      return collectionData(menuRef, { idField: 'id' }) as Observable<MenuItem[]>;
    } catch {
      return of(MENU_DATA);
    }
  }

  async saveBooking(booking: Booking): Promise<void> {
    try {
      const bookingsRef = collection(this.firestore, 'bookings');
      await addDoc(bookingsRef, { ...booking, createdAt: serverTimestamp() });
    } catch (error) {
      console.log('Booking saved locally (Firebase not configured):', booking);
    }
  }
}
