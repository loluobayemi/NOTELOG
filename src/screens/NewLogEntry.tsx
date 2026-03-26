import * as React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/src/components/ui/Button";
import { ArrowLeft, BookOpen, Image as ImageIcon, Link as LinkIcon, Send, Calendar } from "lucide-react";
import { motion } from "motion/react";

export default function NewLogEntry() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-3xl font-bold font-headline text-on-surface tracking-tight">New Log Entry</h2>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="tonal-card p-8 space-y-6"
      >
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Entry Title</label>
          <input 
            required
            type="text" 
            placeholder="e.g., Lab Session: Advanced Thermodynamics"
            className="input-field"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Date of Activity</label>
            <div className="relative">
              <input 
                required
                type="date" 
                className="input-field pl-12"
              />
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Category</label>
            <select className="input-field">
              <option>Lab Session</option>
              <option>Field Work</option>
              <option>Seminar/Workshop</option>
              <option>Thesis Research</option>
              <option>Industrial Visit</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Detailed Description</label>
          <textarea 
            required
            rows={6}
            placeholder="Describe the activities, findings, and learning outcomes..."
            className="input-field resize-none"
          />
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Attachments (Optional)</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button type="button" className="aspect-square rounded-2xl border-2 border-dashed border-outline-variant/30 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-on-surface-variant">
              <ImageIcon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Add Image</span>
            </button>
            <button type="button" className="aspect-square rounded-2xl border-2 border-dashed border-outline-variant/30 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-on-surface-variant">
              <LinkIcon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Add Link</span>
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/20 flex items-center justify-end gap-4">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting} className="gap-2 min-w-[160px]">
            {isSubmitting ? (
              "Submitting..."
            ) : (
              <>
                <Send className="w-5 h-5" />
                Submit Entry
              </>
            )}
          </Button>
        </div>
      </motion.form>

      <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/10 flex items-start gap-4">
        <div className="p-3 rounded-xl bg-primary/10 text-primary">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold text-on-surface">Submission Tip</h4>
          <p className="text-sm text-on-surface-variant mt-1">
            Be as detailed as possible in your description. Your supervisor uses this information to track your progress and provide meaningful feedback.
          </p>
        </div>
      </div>
    </div>
  );
}
