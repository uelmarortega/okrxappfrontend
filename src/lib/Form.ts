// npm dependencies
import FormBase from 'vform';

export default class Form extends FormBase {
[x: string]: any;
  constructor(data: any = {}) {
    super(data);
  }
}