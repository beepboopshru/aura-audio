import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {firebase} from '@genkit-ai/firebase/server';

export const ai = genkit({
  plugins: [firebase(), googleAI({credentials: {provider: 'firebase'}})],
  model: 'googleai/gemini-2.5-flash',
});
