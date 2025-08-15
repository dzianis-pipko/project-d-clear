
export type ResponseTypes = 'choice' | 'text' | 'integer' | 'choice_predefined' 

export type AnswerType = string;

export interface Question {
    id: string;
    text: string;
    type: ResponseTypes;
    choices?: AnswerType[];
}
  
export interface IForm {
    id: string;
    title: string;
    description: string;
    document?: File | string;
    start_date: Date | string;
    end_date: Date | string;
    json_data: {
        questions: Question[],
    }
}
export interface RequestFetchDetailCompaings {
  id: string;
}

export interface ResponseFetchCompaings {
  count: number;
  next: any;
  previous: any;
  results: IForm[];
}