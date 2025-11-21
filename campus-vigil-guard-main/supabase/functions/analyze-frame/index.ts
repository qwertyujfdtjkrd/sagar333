import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { frame } = await req.json();
    
    if (!frame) {
      throw new Error('No frame provided');
    }

    // Mock detection logic - replace with actual AI model integration
    const detectionTypes = [
      { status: 'normal', message: 'Normal', type: null, confidence: null },
      { status: 'warning', message: 'Possible smoke (65%)', type: 'smoke', confidence: 65 },
      { status: 'danger', message: 'Fire detected (87%)', type: 'fire', confidence: 87 },
      { status: 'danger', message: 'Fight detected (92%)', type: 'fight', confidence: 92 },
      { status: 'danger', message: 'Fall detected (78%)', type: 'fall', confidence: 78 },
    ];

    // Randomly select detection for demo (90% normal, 10% anomaly)
    const random = Math.random();
    const result = random > 0.9 
      ? detectionTypes[Math.floor(Math.random() * (detectionTypes.length - 1)) + 1]
      : detectionTypes[0];

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
