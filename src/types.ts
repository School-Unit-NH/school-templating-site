export interface DropdownData {
    title: string;
    type?: 'button';
    variant?: 'primary' | 'secondary';
    content: {
        title: string;
        context: string;
        num: number;
    }[];
}