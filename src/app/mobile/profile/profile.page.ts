// profile.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, NavController, ToastController, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

interface ChildProfile {
  id: string;
  name: string;
  gender: string;
  birthDate: string;
  age: number;
  schoolLevel: string;
  needs: string[];
  amount: number;
  currency: string;
  photo: string;
  association: {
    name: string;
    logo: string;
    description: string;
  };
  greeting: string;
  whyHelp: string;
  isSponsored: boolean;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ProfilePage implements OnInit {
  childProfile: ChildProfile | null = null;
  isLoading = true;
  isSponsoring = false;

  constructor(
    private navCtrl: NavController,
    private router: Router,
    private route: ActivatedRoute,
    private toastController: ToastController,
    private loadingController: LoadingController
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const childId = params.get('id');
      if (childId) {
        this.loadChildProfile(childId);
      } else {
        // Gérer le cas où aucun ID n'est fourni, par exemple charger un profil par défaut ou afficher une erreur
        console.warn('No child ID provided in URL, loading default profile.');
        this.loadChildProfile('1'); // Charger un profil par défaut si l'ID est manquant
      }
    });
  }

  async loadChildProfile(id: string) {
    try {
      this.isLoading = true;
      await this.delay(1000); // Simuler un chargement de données

      // Mock API call based on ID
      this.childProfile = this.getMockProfileById(id);

      if (!this.childProfile) {
        this.showToast('Profil non trouvé', 'danger');
        this.navCtrl.back();
      }

    } catch (error) {
      console.error('Erreur lors du chargement du profil:', error);
      this.showToast('Erreur lors du chargement du profil', 'danger');
    } finally {
      this.isLoading = false;
    }
  }

  private getMockProfileById(id: string): ChildProfile | null {
    const profiles: ChildProfile[] = [
      {
        id: '1',
        name: 'Amadou Dembélé',
        gender: 'Homme',
        birthDate: '7/11/2007',
        age: 7,
        schoolLevel: 'Second cycle',
        needs: ['Fournitures scolaires', 'Cantine'],
        amount: 30000,
        currency: 'fcfa',
        photo: '/assets/img/Rectangle0.png',
        association: {
          name: 'Association Alp',
          logo: '/assets/icon/logo.png',
          description: 'Notre association soutient la scolarité des enfants grâce au parrainage. Ensemble, nous offrons éducation, fournitures et espoir pour un avenir meilleur.'
        },
        greeting: 'Je rêve d\'aller à l\'école chaque jour et d\'apprendre pour construire un meilleur avenir. Avec votre aide, je pourrai réaliser mes rêves et aider ma famille.',
        whyHelp: 'Aider cet enfant, c\'est lui donner bien plus qu\'un soutien matériel. C\'est lui offrir l\'espoir, l\'éducation et la possibilité de construire un avenir meilleur pour lui et sa communauté.',
        isSponsored: false
      },
      {
        id: '2',
        name: 'Fatoumata Traoré',
        gender: 'Femme',
        birthDate: '15/03/2008',
        age: 6,
        schoolLevel: 'Premier cycle',
        needs: ['Manuels scolaires', 'Uniforme'],
        amount: 25000,
        currency: 'fcfa',
        photo: '/assets/img/Rectangle.png',
        association: {
          name: 'Association Alp',
          logo: '/assets/icon/logo.png',
          description: 'Notre association soutient la scolarité des enfants grâce au parrainage. Ensemble, nous offrons éducation, fournitures et espoir pour un avenir meilleur.'
        },
        greeting: 'J\'aime lire et apprendre de nouvelles choses. Votre soutien peut m\'aider à aller à l\'école et à réaliser mon rêve de devenir enseignante.',
        whyHelp: 'Chaque enfant mérite une chance d\'apprendre et de grandir. En aidant Fatoumata, vous lui ouvrez les portes d\'un avenir prometteur et l\'encouragez à poursuivre ses rêves.',
        isSponsored: false
      },
      {
        id: '3',
        name: 'Moussa Camara',
        gender: 'Homme',
        birthDate: '01/09/2009',
        age: 5,
        schoolLevel: 'Maternelle',
        needs: ['Vêtements', 'Aliments'],
        amount: 20000,
        currency: 'fcfa',
        photo: '/assets/img/child3.png',
        association: {
          name: 'Association Alp',
          logo: '/assets/icon/logo.png',
          description: 'Notre association soutient la scolarité des enfants grâce au parrainage. Ensemble, nous offrons éducation, fournitures et espoir pour un avenir meilleur.'
        },
        greeting: 'Je suis un enfant plein d\'énergie et de curiosité. Aider les enfants, c\'est soutenir notre avenir collectif et bâtir un monde meilleur pour tous.',
        whyHelp: 'Aider Moussa, c\'est investir dans l\'avenir. Votre générosité lui permettra d\'accéder à l\'éducation et aux soins nécessaires pour son développement, lui offrant ainsi un départ équitable dans la vie.',
        isSponsored: true
      }
    ];
    return profiles.find(profile => profile.id === id) || null;
  }

  goBack() {
    this.navCtrl.back();
  }

  async shareProfile() {
    if (!this.childProfile) return;

    try {
      const shareData = {
        title: `Profil de ${this.childProfile.name}`,
        text: `Découvrez le profil de ${this.childProfile.name}, un enfant qui a besoin de votre aide pour sa scolarité.`,
        url: window.location.href
      };

      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback pour les navigateurs qui ne supportent pas l'API Share
        await navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`);
        this.showToast('Lien copié dans le presse-papiers', 'success');
      }
    } catch (error) {
      console.error('Erreur lors du partage:', error);
      this.showToast('Erreur lors du partage', 'danger');
    }
  }

  async sponsorChild() {
    if (!this.childProfile) return;

    const loading = await this.loadingController.create({
      message: 'Traitement en cours...',
      duration: 2000
    });

    try {
      await loading.present();
      
      // Simuler le processus de parrainage
      await this.delay(2000);
      
      this.childProfile.isSponsored = true;
      this.isSponsoring = true;
      
      await loading.dismiss();
      this.showToast(`Merci ! Vous parrainez maintenant ${this.childProfile.name}`, 'success');
      
      // Rediriger vers la page de paiement ou de confirmation
      setTimeout(() => {
        this.router.navigate(['/payment'], { 
          queryParams: { childId: this.childProfile?.id } 
        });
      }, 1500);
      
    } catch (error) {
      await loading.dismiss();
      console.error('Erreur lors du parrainage:', error);
      this.showToast('Erreur lors du parrainage', 'danger');
    }
  }

  getFormattedAmount(): string {
    if (!this.childProfile) return '';
    return `${this.childProfile.amount.toLocaleString()} ${this.childProfile.currency}`;
  }

  getNeedsText(): string {
    if (!this.childProfile) return '';
    return this.childProfile.needs.join(', ');
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private async showToast(message: string, color: 'success' | 'danger' | 'warning' = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color,
      position: 'bottom'
    });
    await toast.present();
  }
}