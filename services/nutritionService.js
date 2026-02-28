import axios from 'axios';

const API_KEY = 'YOUR_OPENAI_API_KEY'; // Replace with env var in production
const API_URL = 'https://api.openai.com/v1/chat/completions';

export const analyzeFoodImage = async (base64Image) => {
  try {
    const response = await axios.post(
      API_URL,
      {
        model: 'gpt-4-turbo',
        messages: [
          {
            role: 'system',
            content: `You are an expert nutritionist with deep knowledge of Asian cuisine and TCM (Traditional Chinese Medicine). 
            Analyze the food in the image. Identify the dish, estimate portion size, calories, macros, and provide a 1-sentence health tip based on TCM principles (e.g., "This is heaty, drink barley water").
            
            Return ONLY a valid JSON object with this structure:
            {
              "dishName": "String",
              "calories": Number,
              "protein": "String (g)",
              "carbs": "String (g)",
              "fat": "String (g)",
              "tcmTip": "String"
            }`
          },
          {
            role: 'user',
            content: [
              { type: 'text', text: 'Analyze this meal.' },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        max_tokens: 500
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`
        }
      }
    );

    const content = response.data.choices[0].message.content;
    // Clean up potential markdown formatting if GPT adds it
    const jsonString = content.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error analyzing food:', error);
    throw error;
  }
};
