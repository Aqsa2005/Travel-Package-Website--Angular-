import { Component } from '@angular/core';
import { Form } from "../../components/form/form";
import { Accordion } from "../../components/accordion/accordion";

@Component({
  selector: 'app-contacts',
  imports: [Form, Accordion],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {}
