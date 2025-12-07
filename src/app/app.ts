import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Book } from './Component/book/book';
import { Navbar } from './Component/navbar/navbar';
import { Footer } from './Component/footer/footer';
import { Home } from './Component/home/home';
import { BookComponentPerant } from './Component/book-component-perant/book-component-perant';

@Component({
  selector: 'app-root',
  imports: [Navbar,Footer,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Library_Angular_Project');
}
