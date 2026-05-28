import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'BofA Digital Banking';
  username = '';
  password = '';
  usernameError = '';
  passwordError = '';

  onLogin(): void {
    this.usernameError = this.username ? '' : 'Username is required';
    this.passwordError = this.password ? '' : 'Password is required';

    if (this.username && this.password) {
      alert('Login submitted for: ' + this.username);
    }
  }
}
