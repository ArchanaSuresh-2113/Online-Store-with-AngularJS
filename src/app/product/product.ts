import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  products:any[]=[];


  constructor(private apiservice:Apiservice,private cdr:ChangeDetectorRef){}


       ngOnInit() {

this.apiservice.getproduct().subscribe((data:any)=>{
  this.products=data;
  console.log(data)
});                                       //for loading page

       }

}
