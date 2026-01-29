import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { Data } from '../data/data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
//cards = Array(6);
//title='Leo';
//decription='I am Chillingggg...';
//cards=[
//{name:'Landscape',image:'https://i.pinimg.com/736x/87/9c/cb/879ccbd45cc283cffecd72889c351f32.jpg'},
//{name:'Peace',image:'https://i.pinimg.com/736x/08/d8/11/08d811440c4d35565fcb18021ecdbb4c.jpg'}
//]
products:any[]=[];
constructor(private apiservice:Apiservice){}
ngOnInit(){
  this.apiservice.getProduct().subscribe((data:any)=>{this.products=data;})
}
}