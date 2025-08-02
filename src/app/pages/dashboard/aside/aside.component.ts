import { AfterViewInit, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-aside',
  templateUrl: './aside.component.html',
  styleUrl: './aside.component.css'
})
export class AsideComponent implements OnInit, AfterViewInit {

  ngOnInit() {
    // Initialisation au démarrage du composant
  }

  ngAfterViewInit() {
    // Cette méthode s'exécute après que le DOM soit rendu
    this.initializeSidebarMenu();
  }

  private initializeSidebarMenu() {
    // Vérifier le layout
    const layout = document.documentElement.getAttribute("data-layout");
    
    if (layout === "vertical") {
      this.setupVerticalLayout();
    } else if (layout === "horizontal") {
      this.setupHorizontalLayout();
    }
  }

  private setupVerticalLayout() {
    // Gérer les éléments actifs
    this.handleActiveElements();
    
    // Ajouter les event listeners pour les menus déroulants
    this.setupDropdownListeners();
  }

  private handleActiveElements() {
    // Trouver l'élément correspondant à l'URL actuelle
    const currentUrl = window.location.href;
    const anchors = document.querySelectorAll("#sidebarnav a");
    
    for (let i = 0; i < anchors.length; i++) {
      if (anchors[i].getAttribute('href') === currentUrl) {
        anchors[i].classList.add("active");
        break;
      }
    }

    // Gérer les sous-menus actifs
    document.querySelectorAll("ul#sidebarnav ul li a.active").forEach((link: any) => {
      link.closest("ul").classList.add("in");
      link.closest("ul").parentElement.classList.add("selected");
    });

    // Gérer les éléments sélectionnés
    document.querySelectorAll("#sidebarnav li").forEach((li: any) => {
      const isActive = li.classList.contains("selected");
      if (isActive) {
        const anchor = li.querySelector("a");
        if (anchor) {
          anchor.classList.add("active");
        }
      }
    });
  }

  private setupDropdownListeners() {
    document.querySelectorAll("#sidebarnav a").forEach((link: any) => {
      link.addEventListener("click", (e: Event) => {
        const target = e.currentTarget as HTMLElement;
        const isActive = target.classList.contains("active");
        const parentUl = target.closest("ul");
        
        if (!isActive) {
          // Fermer tous les autres menus et supprimer les classes
          if (parentUl) {
            parentUl.querySelectorAll("ul").forEach((submenu: any) => {
              submenu.classList.remove("in");
            });
            parentUl.querySelectorAll("a").forEach((navLink: any) => {
              navLink.classList.remove("active");
            });
          }

          // Ouvrir le nouveau menu et ajouter la classe
          const submenu = target.nextElementSibling;
          if (submenu) {
            submenu.classList.add("in");
          }

          target.classList.add("active");
        } else {
          // Fermer le menu actif
          target.classList.remove("active");
          if (parentUl) {
            parentUl.classList.remove("active");
          }
          const submenu = target.nextElementSibling;
          if (submenu) {
            submenu.classList.remove("in");
          }
        }
      });
    });
  }

  private setupHorizontalLayout() {
    // Logique pour le layout horizontal (si nécessaire)
    const currentUrl = window.location.href;
    const anchors = document.querySelectorAll("#sidebarnavh ul#sidebarnav a");
    
    for (let i = 0; i < anchors.length; i++) {
      if (anchors[i].getAttribute('href') === currentUrl) {
        anchors[i].classList.add("active");
        break;
      }
    }

    document.querySelectorAll("#sidebarnavh ul#sidebarnav a.active").forEach((link: any) => {
      link.closest("a").parentElement.classList.add("selected");
      link.closest("ul").parentElement.classList.add("selected");
    });
  }
}
