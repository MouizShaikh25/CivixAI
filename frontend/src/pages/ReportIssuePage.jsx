import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { analyzeComplaint, submitComplaint } from '../services/api';
import { MapPin, Image as ImageIcon, Sparkles, Send, Loader2 } from 'lucide-react';

function ReportIssuePage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(null);
  const navigate = useNavigate();

  const handleAnalyze = async (data) => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeComplaint(data.description, data.imageUrl);
      setAnalysisResult(result);
      setFormData(data);
    } catch (error) {
      console.error("Analysis failed", error);
      alert("AI Analysis failed. You can still submit your complaint.");
      setFormData(data);
      setAnalysisResult({ ai_status: 'failed' });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const finalPayload = {
        description: formData.description,
        location: {
          address: formData.address,
        },
        image_url: formData.imageUrl || null,
        ...analysisResult, // merge AI results
      };
      const response = await submitComplaint(finalPayload);
      alert(`Complaint submitted successfully! Your ID is ${response.complaint_id}`);
      navigate('/track');
    } catch (error) {
      console.error("Submission failed", error);
      alert("Failed to submit complaint.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Report a Civic Issue</h1>
      
      {!analysisResult ? (
        <form onSubmit={handleSubmit(handleAnalyze)} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-1">Describe the problem</label>
            <textarea
              {...register('description', { required: true })}
              rows="4"
              className="w-full border-slate-300 rounded-md shadow-sm border p-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="E.g. There is a huge pothole on Main Street near the park..."
            ></textarea>
            {errors.description && <span className="text-red-500 text-sm">Description is required</span>}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-1"><MapPin className="inline w-4 h-4 mr-1"/> Location Address</label>
            <input
              type="text"
              {...register('address', { required: true })}
              className="w-full border-slate-300 rounded-md shadow-sm border p-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="123 Main St"
            />
            {errors.address && <span className="text-red-500 text-sm">Address is required</span>}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-1"><ImageIcon className="inline w-4 h-4 mr-1"/> Image URL (Optional)</label>
            <input
              type="text"
              {...register('imageUrl')}
              className="w-full border-slate-300 rounded-md shadow-sm border p-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <button
            type="submit"
            disabled={isAnalyzing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300 flex justify-center items-center gap-2 disabled:bg-blue-400"
          >
            {isAnalyzing ? <Loader2 className="animate-spin w-5 h-5"/> : <Sparkles className="w-5 h-5" />}
            {isAnalyzing ? "Analyzing with AI..." : "Analyze & Continue"}
          </button>
        </form>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold mb-4 text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600"/> AI Analysis Results
          </h2>
          
          {analysisResult.ai_status !== 'failed' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 p-4 rounded-md">
                <p className="text-sm text-slate-500">Category</p>
                <p className="font-semibold text-slate-900">{analysisResult.category}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-md">
                <p className="text-sm text-slate-500">Priority</p>
                <p className="font-semibold text-slate-900">{analysisResult.priority}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-md">
                <p className="text-sm text-slate-500">Department</p>
                <p className="font-semibold text-slate-900">{analysisResult.department}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-md">
                <p className="text-sm text-slate-500">AI Confidence</p>
                <p className="font-semibold text-slate-900">{Math.round(analysisResult.confidence * 100)}%</p>
              </div>
              <div className="col-span-1 md:col-span-2 bg-slate-50 p-4 rounded-md">
                <p className="text-sm text-slate-500">Summary</p>
                <p className="font-medium text-slate-900">{analysisResult.summary}</p>
              </div>
              <div className="col-span-1 md:col-span-2 bg-slate-50 p-4 rounded-md">
                <p className="text-sm text-slate-500">AI Reasoning</p>
                <p className="text-slate-700 text-sm">{analysisResult.reasoning}</p>
              </div>
            </div>
          ) : (
             <div className="mb-6 p-4 bg-yellow-50 text-yellow-800 rounded-md">
               AI Analysis is temporarily unavailable. You can still submit your complaint.
             </div>
          )}

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => setAnalysisResult(null)}
              className="px-4 py-2 text-slate-600 border border-slate-300 rounded-md hover:bg-slate-50"
            >
              Edit Details
            </button>
            <button
              type="button"
              onClick={handleFinalSubmit}
              disabled={isSubmitting}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md flex items-center gap-2 disabled:bg-green-400"
            >
               {isSubmitting ? <Loader2 className="animate-spin w-5 h-5"/> : <Send className="w-4 h-4"/>}
               Submit Complaint
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportIssuePage;
