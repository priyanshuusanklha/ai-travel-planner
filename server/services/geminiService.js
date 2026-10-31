const { GoogleGenerativeAI } = require('@google/generative-ai');

const generateItinerary = async (tripDetails) => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const { destination, startDate, endDate, budget, travelStyle, travelers, interests } = tripDetails;

    const prompt = `
      You are an expert travel planner. Create a detailed travel itinerary for the following trip:
      Destination: ${destination}
      Start Date: ${startDate}
      End Date: ${endDate}
      Budget: ${budget}
      Travel Style: ${travelStyle}
      Number of Travelers: ${travelers}
      Interests: ${interests.join(', ')}

      Respond with a JSON object that has EXACTLY this structure, NO extra text or markdown formatting outside the JSON:
      {
        "destination": "string",
        "summary": "Brief overview of the trip",
        "totalEstimatedCost": "string with currency",
        "currency": "local currency code",
        "bestTimeToVisit": "string",
        "budgetBreakdown": {
          "accommodation": "estimated total",
          "food": "estimated total",
          "activities": "estimated total",
          "transportation": "estimated total"
        },
        "days": [
          {
            "day": 1,
            "title": "Day theme/title",
            "activities": [
              {
                "time": "Morning/Afternoon/Evening",
                "activity": "Description",
                "location": "Place name",
                "estimatedCost": "$XX",
                "duration": "X hours",
                "tips": "Helpful tip"
              }
            ]
          }
        ],
        "hotels": [
          {
            "name": "Hotel name",
            "priceRange": "$XX-$XX/night",
            "rating": "4.5/5",
            "description": "Brief description",
            "tier": "budget/moderate/luxury"
          }
        ],
        "restaurants": [
          {
            "name": "Restaurant name",
            "cuisine": "Type",
            "priceRange": "$XX-$XX",
            "mustTry": "Signature dish",
            "description": "Brief description"
          }
        ],
        "packingList": ["item1", "item2"],
        "culturalTips": ["tip1", "tip2"],
        "transportationTips": ["tip1", "tip2"]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Clean up potential markdown formatting around JSON
    text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

    try {
      return JSON.parse(text);
    } catch (parseError) {
      console.error('Error parsing JSON from Gemini:', text);
      throw new Error('Failed to parse AI response into JSON');
    }

  } catch (error) {
    console.error('Error generating itinerary:', error);
    throw new Error('Failed to generate itinerary');
  }
};

module.exports = { generateItinerary };
