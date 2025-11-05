export interface Exercise {
  id?:string
  name:string;
  description?:string;
  is_pull:boolean;
  is_push:boolean;
  is_compound:boolean;
  is_bodyweight:boolean;
  target_muscle:string;
  weights_required:boolean;
  is_home_friendly:boolean;
}
