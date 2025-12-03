import { Component, Input } from '@angular/core';
import { ITovar } from '../../data/interfaces/tovar.interface';
import { CommonModule } from '@angular/common';  
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-tovar-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './tovar-profile.html',
  styleUrl: './tovar-profile.scss'
})
export class TovarProfile {
  // public testImgUrl: string = "https://localhost:7064/images/грант.jpg";
  // получает компонент от родителя данные о товаре, компонет TovarProfile отрисовывает
  @Input() tovar?: ITovar;

}
