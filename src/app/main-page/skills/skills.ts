import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  skills = [
    {name: 'Angular', icon: 'angular', learned: true},
    {name: 'Bootstrap', icon: 'bootstrap', learned: true},
    {name: 'Php', icon: 'php', learned: false},
    {name: 'CSS', icon: 'css', learned: true},
    {name: 'Supabase', icon: 'supabase', learned: true},
    {name: 'Git', icon: 'git', learned: true},
    {name: 'Python', icon: 'python', learned: false},
    {name: 'HTML', icon: 'html5', learned: true},
    {name: 'JavaScript', icon: 'javascript', learned: true},
    {name: 'REST-API', icon: 'rest-api', learned: false},
    {name: 'Sass', icon: 'sass', learned: true},
    {name: 'Rust', icon: 'rust', learned: false},
    {name: 'Scrum', icon: 'scrum', learned: true},
    {name: 'TypeScript', icon: 'typescript', learned: true},
    {name: 'Wordpress', icon: 'wordpress', learned: false},
  ]

  // Anzahl der Kopien pro reihe fuer das Laufband (muss zu $copies in skill.scss passen)
  copies = [0, 1, 2, 3];

  //Teilt die Skills gleichmaessig auf 2 Reihen fuer die Laufband-Animation auf
  get rows() {
    const size = Math.ceil(this.skills.length / 2);
    return [
      this.skills.slice(0, size),
      this.skills.slice(size, size * 2)
    ]
  }
}
