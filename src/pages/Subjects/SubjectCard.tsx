import type { Subject } from '@/shared/types'
import { BookOpen, User, MapPin } from 'lucide-react'

type SubjectCardProps = {
  subject: Subject
}

export const SubjectCard = ({ subject }: SubjectCardProps) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4"
      style={{ borderLeftColor: subject.color }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {subject.name}
          </h3>
          {subject.description && (
            <p className="text-sm text-gray-600">
              {subject.description}
            </p>
          )}
        </div>
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: subject.color + '20' }}
        >
          <BookOpen 
            size={24} 
            style={{ color: subject.color }}
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-gray-700">
          <User size={16} className="text-gray-500" />
          <span className="text-sm">{subject.teacher}</span>
        </div>
        
        {subject.room && (
          <div className="flex items-center gap-2 text-gray-700">
            <MapPin size={16} className="text-gray-500" />
            <span className="text-sm">Кабинет {subject.room}</span>
          </div>
        )}
      </div>
    </div>
  )
}
