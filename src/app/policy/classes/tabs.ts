import { FormGroup } from '@angular/forms';
import { ParamType } from '@app/policy/models';

export  abstract class Tabs {
    protected tabList;
    protected _showTab: boolean;  
    protected tabValueList;
    
    constructor() {
        this.tabList = [];
        this.tabValueList = [];
        this._showTab = false;
    }

    public length(): number {
        return this.tabList.length;
    }

    public abstract perform(param: ParamType): string[];    
    public abstract showTab(): boolean;
    public abstract save(form: FormGroup); 
    public abstract getTabValue(tabName): string;     
}
