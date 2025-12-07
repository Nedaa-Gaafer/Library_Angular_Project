import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cridet',
})
export class CridetPipe implements PipeTransform {

  transform(value: string | number | null): string {
   if (value === null || value === undefined) return '';


    const digits = String(value).replace(/\D+/g, '');

    if (!digits) return '';
    return digits.replace(/(\d{4})(?=\d)/g, '$1 - ');
  
  }

}
