export const phone='+923061706866', email='bilalsalman6866@gmail.com';
export const wa=`https://wa.me/923061706866?text=${encodeURIComponent('Hello Bilal, I visited your portfolio and would like to discuss a work opportunity.')}`;
type Block={id:string;title:string;text?:string;items?:string[];cards?:[string,string][];steps?:boolean};
export const blocks:Block[]=[
{id:'intro',title:'Professional introduction',text:'An emerging data entry and computer operator professional with working knowledge of Microsoft Word and Excel, currently pursuing a Computer Operator Diploma and interested in office and computer-based work.'},
{id:'about',title:'About me',text:'I am Bilal Salman from Rahim Yar Khan. I enjoy computer operations, careful data handling and keeping office work organized. I completed Intermediate at Khwaja Fareed College and I am continuing to learn through a Computer Operator Diploma.'},
{id:'objective',title:'Career objective',text:'To begin a role as a Data Entry Operator, Computer Operator, Office Assistant or Junior Office Support, where I can apply my Word, Excel and data entry skills, work in an organized way and keep developing professionally.'},
{id:'skills',title:'Skills overview',items:['Data Entry','Microsoft Word','Microsoft Excel','Computer Operations','Document Preparation','Spreadsheet Data Management','Basic Office Productivity Tasks']},
{id:'word',title:'Microsoft Word skills',items:['Creating and editing documents','Text formatting','Headings and paragraph formatting','Page layout','Creating tables','Organizing content','Preparing clean, readable documents']},
{id:'excel',title:'Microsoft Excel skills',items:['Spreadsheet data entry','Organizing rows and columns','Cell formatting','Creating and formatting tables','Managing worksheets','Basic spreadsheet organization']},
{id:'data',title:'Data entry expertise',items:['Structured data entry','Organizing information','Spreadsheet data management','Consistent formatting','Reviewing entries for errors','Document and record organization']},
{id:'computer',title:'Computer operator skills',items:['File and folder organization','Everyday computer use','Typing and editing documents','Saving and preparing files for printing']},
{id:'services',title:'Services',cards:[['Data entry','Typing your information into a clear, structured format.'],['Word formatting','Tidy headings, paragraphs, tables and page layout.'],['Excel data entry','Entering records into spreadsheets accurately and consistently.'],['Spreadsheet organization','Arranging sheets, columns and tables so data is easy to find.'],['Document preparation','Turning notes and drafts into clean documents.'],['Office assistance','Basic computer-based support for daily office tasks.']]},
{id:'education',title:'Education',cards:[['Intermediate','Khwaja Fareed College, Rahim Yar Khan, Pakistan']]},
{id:'training',title:'Current professional training',cards:[['Computer Operator Diploma','Currently pursuing. It supports my knowledge of computer operation and office productivity.']]},
{id:'strengths',title:'Professional strengths',items:['Organized approach to tasks','Attention to detail','Clear document presentation','Willingness to learn','Commitment to completing assigned work']},
{id:'process',title:'Work process',steps:true,cards:[['Understand','Understand the task.'],['Organize','Organize the information.'],['Complete','Do the computer-based work.'],['Review','Check and prepare the final result.']]},
{id:'careers',title:'Career opportunities I am seeking',items:['Data Entry Operator','Computer Operator','Office Assistant','Junior Office Support','Administrative Support']},
{id:'why',title:'Why work with Bilal',items:['Relevant computer skills','Microsoft Office familiarity','Intermediate education','Ongoing professional development','Interest in organized office work']},
];
export const samples=[
{title:'Excel data management sample',rows:[['ID','Item','Qty'],['001','Paper','40'],['002','Pens','120'],['003','Files','35']]},
{title:'Word document sample',rows:[['Office Notice'],['Subject: Weekly meeting'],['Date, time and agenda'],['Prepared by: Demo user']]},
{title:'Organized data entry sample',rows:[['Name','City','Status'],['Person A','City 1','Done'],['Person B','City 2','Done'],['Person C','City 3','Check']]}];
export const faqs=[['What computer skills does Bilal have?','Data entry, Microsoft Word, Microsoft Excel and computer-related office work.'],['Is Bilal familiar with Microsoft Excel?','Yes, for everyday data entry, formatting and organizing sheets.'],['Is Bilal familiar with Microsoft Word?','Yes, for creating, editing and formatting documents.'],['Is he pursuing further training?','Yes, a Computer Operator Diploma.'],['How can someone contact Bilal?','By WhatsApp or email, using the contact section.'],['Is a CV available?','Yes, use any Download CV button.']];
