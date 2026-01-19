import { useState } from 'react'
import {
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Camera,
  Upload,
  X,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'

const allReports = [
  {
    id: 'RPT-1248',
    type: 'Wrong Side Driving',
    location: 'MG Road, Bangalore',
    coordinates: '12.9716° N, 77.5946° E',
    reporter: 'Rajesh Kumar',
    reporterEmail: 'rajesh.k@email.com',
    date: '2026-01-18',
    time: '14:30',
    status: 'pending',
    priority: 'high',
    vehicleNumber: 'KA-01-AB-1234',
    description: 'Vehicle driving on wrong side near traffic signal',
    hasPhoto: true,
  },
  {
    id: 'RPT-1247',
    type: 'Signal Violation',
    location: 'Connaught Place, Delhi',
    coordinates: '28.6315° N, 77.2167° E',
    reporter: 'Priya Sharma',
    reporterEmail: 'priya.s@email.com',
    date: '2026-01-18',
    time: '13:45',
    status: 'under-review',
    priority: 'medium',
    vehicleNumber: 'DL-03-CD-5678',
    description: 'Jumped red light at main intersection',
    hasPhoto: true,
  },
  {
    id: 'RPT-1246',
    type: 'No Helmet',
    location: 'Anna Salai, Chennai',
    coordinates: '13.0827° N, 80.2707° E',
    reporter: 'Amit Patel',
    reporterEmail: 'amit.p@email.com',
    date: '2026-01-18',
    time: '12:15',
    status: 'resolved',
    priority: 'low',
    vehicleNumber: 'TN-09-EF-9012',
    description: 'Rider without helmet on two-wheeler',
    hasPhoto: true,
  },
  {
    id: 'RPT-1245',
    type: 'Triple Riding',
    location: 'Park Street, Kolkata',
    coordinates: '22.5726° N, 88.3639° E',
    reporter: 'Sneha Desai',
    reporterEmail: 'sneha.d@email.com',
    date: '2026-01-17',
    time: '18:20',
    status: 'pending',
    priority: 'high',
    vehicleNumber: 'WB-02-GH-3456',
    description: 'Three people riding on a two-wheeler',
    hasPhoto: true,
  },
  {
    id: 'RPT-1244',
    type: 'Parking Violation',
    location: 'Marine Drive, Mumbai',
    coordinates: '18.9432° N, 72.8236° E',
    reporter: 'Vikram Singh',
    reporterEmail: 'vikram.s@email.com',
    date: '2026-01-17',
    time: '16:00',
    status: 'rejected',
    priority: 'low',
    vehicleNumber: 'MH-01-IJ-7890',
    description: 'Car parked in no-parking zone',
    hasPhoto: false,
  },
]

type Report = (typeof allReports)[0]

export function ReportsManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [reports, setReports] = useState(allReports)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleApprove = () => {
    if (selectedReport) {
      setReports((prevReports) =>
        prevReports.map((report) =>
          report.id === selectedReport.id
            ? { ...report, status: 'resolved' }
            : report,
        ),
      )
      setSelectedReport(null)
      setUploadedImage(null)
    }
  }

  const handleReject = () => {
    if (selectedReport) {
      setReports((prevReports) =>
        prevReports.map((report) =>
          report.id === selectedReport.id
            ? { ...report, status: 'rejected' }
            : report,
        ),
      )
      setSelectedReport(null)
      setUploadedImage(null)
    }
  }

  const handleMarkUnderReview = () => {
    if (selectedReport) {
      setReports((prevReports) =>
        prevReports.map((report) =>
          report.id === selectedReport.id
            ? { ...report, status: 'under-review' }
            : report,
        ),
      )
      setSelectedReport(null)
      setUploadedImage(null)
    }
  }

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || report.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleExport = () => {
    const headers = [
      'ID',
      'Type',
      'Location',
      'Vehicle Number',
      'Date',
      'Time',
      'Status',
      'Priority',
    ]

    const rows = filteredReports.map((r) => [
      r.id,
      r.type,
      r.location,
      r.vehicleNumber,
      r.date,
      r.time,
      r.status,
      r.priority,
    ])

    const csvContent = [headers, ...rows].map((e) => e.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'reports.csv'
    link.click()
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-normal text-gray-900 mb-2">
          Reports Management
        </h1>
        <p className="text-gray-600">Review and manage all violation reports</p>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID, type, location, or vehicle number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 h-11 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-45 h-11!">
                <div className="flex items-center gap-2">
                  <Filter />
                  <SelectValue placeholder="All Status" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="under-review">Under Review</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Export */}
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Report ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Violation Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Vehicle Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="hover:bg-gray-50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">
                    {report.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {report.hasPhoto && (
                        <Camera className="w-4 h-4 text-gray-400" />
                      )}
                      <span className="text-sm text-gray-900">
                        {report.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {report.location}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-mono whitespace-nowrap">
                    {report.vehicleNumber}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {report.date}
                    <br />
                    <span className="text-xs text-gray-500">{report.time}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        report.status === 'resolved'
                          ? 'bg-green-100 text-green-800'
                          : report.status === 'under-review'
                            ? 'bg-blue-100 text-blue-800'
                            : report.status === 'rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {report.status === 'resolved'
                        ? 'Resolved'
                        : report.status === 'under-review'
                          ? 'Under Review'
                          : report.status === 'rejected'
                            ? 'Rejected'
                            : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        report.priority === 'high'
                          ? 'bg-red-100 text-red-800'
                          : report.priority === 'medium'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {report.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setSelectedReport(report)}
                      className="text-blue-900 hover:text-blue-700 transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Details Modal */}
      <div className="w-full">
        <Dialog
          open={!!selectedReport}
          onOpenChange={() => setSelectedReport(null)}
        >
          <DialogContent className="w-full max-w-225! max-h-[90vh] overflow-y-auto p-0">
            <DialogHeader className="px-6 py-5 border-b">
              <DialogTitle className="text-xl font-normal">
                Report Details - {selectedReport?.id}
              </DialogTitle>
            </DialogHeader>

            <div className="px-6 py-6 space-y-6">
              {/* Photo Upload Section */}
              <div>
                {uploadedImage || selectedReport?.hasPhoto ? (
                  <div className="relative bg-gray-100 rounded-lg h-60 overflow-hidden">
                    {uploadedImage ? (
                      <>
                        <img
                          src={uploadedImage}
                          alt="Uploaded violation"
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={() => setUploadedImage(null)}
                          className="absolute top-3 right-3 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="flex items-center gap-3">
                          <Camera className="w-16 h-16 text-gray-400" />
                          <span className="text-lg text-gray-500">
                            Violation Photo
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}

                <label
                  htmlFor="photo-upload"
                  className="mt-3 flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <Upload className="w-5 h-5 text-gray-600" />
                  <span className="text-sm text-gray-700">
                    {uploadedImage ? 'Change Photo' : 'Upload Violation Photo'}
                  </span>
                </label>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Violation Type
                  </label>
                  <p className="text-base text-gray-900">
                    {selectedReport?.type}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Vehicle Number
                  </label>
                  <p className="text-base text-gray-900 font-mono">
                    {selectedReport?.vehicleNumber}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Reporter Name
                  </label>
                  <p className="text-base text-gray-900">
                    {selectedReport?.reporter}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Reporter Email
                  </label>
                  <p className="text-base text-gray-900">
                    {selectedReport?.reporterEmail}
                  </p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Location
                  </label>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-base text-gray-900">
                        {selectedReport?.location}
                      </p>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {selectedReport?.coordinates}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Date & Time
                  </label>
                  <p className="text-base text-gray-900">
                    {selectedReport?.date} {selectedReport?.time}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Priority
                  </label>
                  <p className="text-base text-gray-900 capitalize">
                    {selectedReport?.priority}
                  </p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-600 block mb-2">
                    Description
                  </label>
                  <p className="text-base text-gray-900">
                    {selectedReport?.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  onClick={handleApprove}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white h-12 text-base"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Approve
                </Button>
                <Button
                  onClick={handleMarkUnderReview}
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white h-12 text-base"
                >
                  <Clock className="w-5 h-5 mr-2" />
                  Mark Under Review
                </Button>
                <Button
                  onClick={handleReject}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white h-12 text-base"
                >
                  <XCircle className="w-5 h-5 mr-2" />
                  Reject
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
