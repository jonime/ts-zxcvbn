import zxcvbn from 'ts-zxcvbn';
import finnishNames from 'ts-zxcvbn/names/finnish';
import passwords from 'ts-zxcvbn/frequencies/passwords';
import passwordsLite from 'ts-zxcvbn/frequencies/passwords-lite';
import englishNames from 'ts-zxcvbn/names/english';

const lists: string[][] = [
  finnishNames,
  englishNames,
  passwords,
  passwordsLite,
];
const score: number = zxcvbn('password123', { names: lists[0] }).score;
