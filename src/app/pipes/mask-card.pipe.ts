import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'maskCard',
  standalone: true
})
export class MaskCardPipe implements PipeTransform {

  transform(number:string): string {
    return number.replace(/\d(?=\d{4})/g,'*')
  }

}
