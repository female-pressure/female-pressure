export default interface Project {
    year_from: number;  
    year_to?: number;   
    project: string;
    img: string;
    link: string;
    description: string;
    current?: boolean;
}

