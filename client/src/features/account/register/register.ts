import { Component, inject, input, output } from '@angular/core';
import { AccountService } from '../../../core/services/account-service';
import { User } from '../../../types/user';
import { FormsModule } from '@angular/forms';
import { RegisterCreds } from '../../../types/user';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private accountService: AccountService = inject(AccountService);
  cancelRegister = output<boolean>();
  protected creds = {} as RegisterCreds;

  register() {
    this.accountService.register(this.creds).subscribe({
      next: response => {
        console.log(response);
        this.cancel();
      },
      error: error => console.log(error)
    });
  }

  cancel() {
    console.log('cancelled');
    this.cancelRegister.emit(false);
    this.creds = {} as RegisterCreds;
  }
}
