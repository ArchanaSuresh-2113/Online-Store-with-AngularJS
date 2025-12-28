import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';
import { NgClass } from "../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-singleview-list',
  imports: [],
  templateUrl: './singleview-list.html',              
  styleUrl: './singleview-list.css',
})
export class SingleviewList {
  singleproduct:any;                  //declare an array
   //create constructor and object of api service
   constructor(private route:ActivatedRoute,private apiservice:Apiservice,private cdr:ChangeDetectorRef){}

   ngOnInit()
   {
         //parameter mapping
         const productid=this.route.snapshot.paramMap.get('titleid');

         if(productid)
         {
           this.apiservice.getsingleproducts(productid).subscribe((data)=>{

            this.singleproduct=data;
            this.cdr.detectChanges()


           });
         }
   }
    
   

}