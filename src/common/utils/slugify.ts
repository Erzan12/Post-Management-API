export default function slugify(text: string): string {
    return text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g,'-')            //replace spaces with -
    .replace(/[^\w\-]+/g, '')       //remove all non word chars
    .replace(/\-\-+/g, '-')         //replace multiple - with single -
    .replace(/^-+/, '')             //trim - from start
    .replace(/-+/, '')              //trim - from end
}