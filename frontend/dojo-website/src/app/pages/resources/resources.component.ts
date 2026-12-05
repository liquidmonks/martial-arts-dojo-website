import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-resources',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './resources.component.html',
})
export class ResourcesComponent {
  readonly etiquette = [
    'Bow when stepping on and off the mat.',
    'Arrive a few minutes early and help set up.',
    'Keep fingernails trimmed and remove jewelry before class.',
    'Wear clean footwear to the mat edge, never on the mat.',
    'Tell your instructor about any injuries before practice.',
  ];
  readonly glossary = [
    { term: 'Dojo', meaning: 'The place where the way is practiced.' },
    { term: 'Sensei', meaning: 'Teacher.' },
    { term: 'Ukemi', meaning: 'The art of falling and receiving technique safely.' },
    { term: 'Irimi', meaning: 'Entering movement.' },
    { term: 'Kyu / Dan', meaning: 'Student ranks before and after black belt.' },
  ];
}
