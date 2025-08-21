import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../card/card';
import { CardButton } from '../card-button/card-button';
import { CardRoxo } from '../card-roxo/card-roxo';
import { CardRoxoButton } from '../card-roxo-button/card-roxo-button';



@NgModule({
  declarations: [
    Card,
    CardRoxo,
    CardButton,
    CardRoxoButton
  ],
  imports: [
    CommonModule
  ],
  exports: [
    Card,
    CardRoxo,
    CardButton,
    CardRoxoButton
  ],
})
export class CardsModule { }
