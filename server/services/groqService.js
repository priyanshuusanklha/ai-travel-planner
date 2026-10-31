const Groq = require('groq-sdk');

const generateItinerary = async (tripDetails) => {
  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    
    const { destination, startDate, endDate, budget, travelStyle, travelers, interests } = tripDetails;

    const prompt = `
    You are an expert AI travel planner. Create a detailed daily itinerary for a trip to ${destination}.
    
    Trip Details:
    - Dates: ${startDate} to ${endDate}
    - Budget: ${budget}
    - Travel Style: ${travelStyle}
    - Number of Travelers: ${travelers}
    - Interests: ${interests.join(', ')}

    Return ONLY a JSON object exactly matching this structure, with no markdown formatting, no code blocks, and no extra text outside the JSON:
    {
      "destination": "Destination Name",
      "summary": "A 2-3 sentence engaging summary of the trip",
      "bestTimeToVisit": "Brief note on when is best to visit",
      "currency": "Local currency (e.g. USD, EUR, JPY)",
      "totalEstimatedCost": "Total estimated cost range in USD",
      "budgetBreakdown": {
        "accommodation": "Estimated cost",
        "food": "Estimated cost",
        "activities": "Estimated cost",
        "transportation": "Estimated cost"
      },
      "days": [
        {
          "day": 1,
          "title": "Theme of the day (e.g. Arrival & Exploration)",
          "activities": [
            {
              "time": "Morning/Afternoon/Evening",
              "activity": "Detailed description of what to do",
              "location": "Specific place or area",
              "duration": "Estimated time (e.g. 2 hours)",
              "estimatedCost": "Cost (e.g. $20 or Free)",
              "tips": "Pro tip for this specific activity"
            }
          ]
        }
      ],
      "hotels": [
        {
          "name": "Hotel Name",
          "tier": "budget/moderate/luxury",
          "rating": "X.X",
          "priceRange": "$XX - $XXX/night",
          "description": "Brief description"
        }
      ],
      "restaurants": [
        {
          "name": "Restaurant Name",
          "cuisine": "Type of food",
          "priceRange": "$$",
          "mustTry": "Recommended dish",
          "description": "Brief description"
        }
      ],
      "packingList": ["item 1", "item 2", "item 3"],
      "culturalTips": ["tip 1", "tip 2"],
      "transportationTips": ["tip 1", "tip 2"]
    }
    
    CRITICAL: Provide ONLY valid JSON.
    `;

    const response = await groq.chat.completions.create({
      messages: [
        { role: "system", content: "You are a travel planning assistant. Always respond with only valid JSON." },
        { role: "user", content: prompt }
      ],
      model: "llama-3.1-8b-instant", // Fast and capable for this task
      temperature: 0.7,
      response_format: { type: "json_object" }
    });

    let jsonString = response.choices[0].message.content;
    
    // Clean up if Groq returns markdown despite instructions
    jsonString = jsonString.replace(/```json\s*/, '').replace(/```\s*$/, '').trim();

    const parsedData = JSON.parse(jsonString);
    return parsedData;

  } catch (error) {
    console.error('Error generating itinerary with Groq:', error);
    throw new Error('Failed to generate itinerary');
  }
};

module.exports = {
  generateItinerary
};
