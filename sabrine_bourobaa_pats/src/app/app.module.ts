import { NgModule } from "@angular/core";
import {BrowserModule }from '@angular/platform-browser';
import {AppComponent } from './app.component'
import { NavComponent } from "./nav/nav.component";
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { HeaderComponent } from "./header/header.component";

@NgModule({
    declarations: [
    AppComponent,
    NavComponent,
    HeaderComponent
],
imports:[
    
BrowserModule,
MatToolbarModule, 
MatButtonModule,
 MatIconModule


],
providers: [],
bootstrap: [AppComponent]
})

export class AppModule {}