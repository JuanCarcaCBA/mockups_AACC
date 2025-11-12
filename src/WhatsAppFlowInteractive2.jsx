import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, MapPin, Eye, Gauge, Send, Camera, Info, ArrowLeft, FileText, Droplet, CreditCard, Users, Settings } from 'lucide-react';

export default function AguasCordobesasBot() {
  const [currentScreen, setCurrentScreen] = useState('main-menu');
  const [formData, setFormData] = useState({
    unidad: '',
    descripcion: '',
    foto: '',
    lugarEscape: '',
    tipoLugar: '',
    escapeVisible: '',
    rodoMedidor: '',
    validacion: false
  });
  const [errors, setErrors] = useState({});
  const [tramiteNumber] = useState(Math.floor(Math.random() * 900000) + 100000);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };
  

  const validateForm = () => {
    const newErrors = {};
    if (!formData.unidad) newErrors.unidad = 'Campo requerido';
    if (!formData.descripcion) newErrors.descripcion = 'Campo requerido';
    if (!formData.foto) newErrors.foto = 'Campo requerido';
    
    if (formData.foto === '1_NO') {
      if (!formData.lugarEscape) newErrors.lugarEscape = 'Campo requerido';
      if (!formData.tipoLugar) newErrors.tipoLugar = 'Campo requerido';
    }
    
    if (!formData.escapeVisible) newErrors.escapeVisible = 'Campo requerido';
    if (!formData.rodoMedidor) newErrors.rodoMedidor = 'Campo requerido';
    if (!formData.validacion) newErrors.validacion = 'Debe ratificar la ubicación';
    
    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setCurrentScreen('confirmation');
  };

  const handleReset = () => {
    setFormData({
      unidad: '',
      descripcion: '',
      foto: '',
      lugarEscape: '',
      tipoLugar: '',
      escapeVisible: '',
      rodoMedidor: '',
      validacion: false
    });
    setErrors({});
    setCurrentScreen('main-menu');
  };

  const InputField = ({ icon: Icon, label, value, onChange, error, name, placeholder }) => (
    <div className="mb-4">
      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
        <Icon size={18} className="text-emerald-600" />
        {label}
        <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
          error ? 'border-red-500' : 'border-gray-200'
        }`}
      />
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );

  const TextAreaField = ({ icon: Icon, label, value, onChange, error, name, placeholder }) => (
    <div className="mb-4">
      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
        <Icon size={18} className="text-emerald-600" />
        {label}
        <span className="text-red-500">*</span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        rows={3}
        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none ${
          error ? 'border-red-500' : 'border-gray-200'
        }`}
      />
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );

  const DropdownField = ({ icon: Icon, label, value, options, onChange, error, name }) => (
    <div className="mb-4">
      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
        <Icon size={18} className="text-emerald-600" />
        {label}
        <span className="text-red-500">*</span>
      </label>
      <select
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
          error ? 'border-red-500' : 'border-gray-200'
        } bg-white`}
      >
        <option value="">Seleccione una opción</option>

{ (options || []).map(opt => (
  <option key={opt.value} value={opt.value}>{opt.title}</option>
)) }

      </select>
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );

  // PANTALLA: Menú Principal
  if (currentScreen === 'main-menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-emerald-600 text-white rounded-t-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <div className="text-xs bg-emerald-500 px-2 py-1 rounded-full inline-block mb-1">
                    Aguas Cordobesas
                  </div>
                  <div className="font-bold text-lg">Menú Principal</div>
                </div>
              </div>
              <div className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                BOT
              </div>
            </div>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
              Contame, ¿en qué te puedo ayudar?
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Seleccioná una opción para seguir:
            </p>

            <div className="space-y-3">
              <button
                onClick={() => setCurrentScreen('facturacion')}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <CreditCard size={24} />
                <span>Facturación y Pagos</span>
              </button>

              <button
                onClick={() => setCurrentScreen('tramites-admin')}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <FileText size={24} />
                <span>Trámites Administrativos</span>
              </button>

              <button
                onClick={() => setCurrentScreen('solicitudes-tecnicas')}
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <Settings size={24} />
                <span>Solicitudes Técnicas</span>
              </button>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-2xl shadow-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">📊 Información del Sistema</h3>
            <div className="text-xs text-gray-600">
              <span className="font-semibold">Versión:</span> 7.2 | <span className="font-semibold">Estado:</span> Activo
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PANTALLA: Facturación y Pagos
  if (currentScreen === 'facturacion') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard size={48} className="text-blue-600" />
            </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Facturación y Pagos
            </h2>
            <p className="text-gray-600 mb-6">
              Sección en desarrollo. Pronto podrás consultar y gestionar tus pagos aquí.
            </p>
          </div>

          <button
            onClick={() => setCurrentScreen('main-menu')}
            className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-4 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <ArrowLeft size={20} />
            Volver al Menú Principal
          </button>
        </div>
      </div>
    );
  }

  // PANTALLA: Trámites Administrativos
  if (currentScreen === 'tramites-admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-purple-600 text-white rounded-t-3xl p-6 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <FileText size={24} className="text-purple-600" />
              </div>
              <div>
                <div className="font-bold text-lg">Trámites Administrativos</div>
                <div className="text-xs">Seleccioná un trámite</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl p-6">
            <div className="space-y-3 mb-6">
              <button
                onClick={() => setCurrentScreen('coming-soon')}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <Users size={20} />
                <div>
                  <div className="font-bold">Alta o renovación de descuento</div>
                  <div className="text-xs opacity-90">Jubilado y/o pensionado</div>
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('coming-soon')}
                className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-cyan-600 hover:to-cyan-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <Settings size={20} />
                <div>
                  <div className="font-bold">Solicitar cambio de datos</div>
                  <div className="text-xs opacity-90">De la cuenta</div>
                </div>
              </button>
            </div>

            <button
              onClick={() => setCurrentScreen('main-menu')}
              className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <ArrowLeft size={18} />
              Volver al Menú Principal
            </button>
          </div>
        </div>
      </div>
    );
  }

  // PANTALLA: Solicitudes Técnicas
  if (currentScreen === 'solicitudes-tecnicas') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-emerald-600 text-white rounded-t-3xl p-6 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Settings size={24} className="text-emerald-600" />
              </div>
              <div>
                <div className="font-bold text-lg">Solicitudes Técnicas</div>
                <div className="text-xs">Seleccioná un tipo de solicitud</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl p-6">
            <div className="space-y-3 mb-6">
              <button
                onClick={() => setCurrentScreen('escape-form')}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <Droplet size={20} />
                <div>
                  <div className="font-bold">Reporte de Escape UF</div>
                  <div className="text-xs opacity-90">Pérdida de agua potable</div>
                </div>
              </button>
                            <button
                onClick={() => setCurrentScreen('escape-form2')}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <Droplet size={20} />
                <div>
                  <div className="font-bold">Reporte de Escape Dir</div>
                  <div className="text-xs opacity-90">Pérdida de agua potable</div>
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('Baja_presion-form')}
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <AlertCircle size={20} />
                <div>
                  <div className="font-bold">Aviso de Baja Presión</div>
                  <div className="text-xs opacity-90">O falta de agua</div>
                </div>
              </button>
            
              <button
                onClick={() => setCurrentScreen('escape-form3')}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all shadow-lg text-left flex items-center gap-3"
              >
                <Droplet size={20} />
                <div>
                  <div className="font-bold">Reporte de Escape UF - ya registado</div>
                </div>
              </button>
              </div>
            <button
              onClick={() => setCurrentScreen('main-menu')}
              className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <ArrowLeft size={18} />
              Volver al Menú Principal
            </button>
          </div>
        </div>
      </div>
    );
  }

  // PANTALLA: Coming Soon
  if (currentScreen === 'coming-soon') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Info size={48} className="text-gray-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Próximamente
            </h2>
            <p className="text-gray-600 mb-6">
              Esta funcionalidad estará disponible pronto. Estamos trabajando para ofrecerte el mejor servicio.
            </p>
          </div>

          <button
            onClick={() => setCurrentScreen('main-menu')}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <ArrowLeft size={20} />
            Volver al Menú Principal
          </button>
        </div>
      </div>
    );
  }

  // PANTALLA: Menú Final
  if (currentScreen === 'final-menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Contame, ¿en qué más te puedo ayudar?
            </h2>
            <p className="text-gray-600 mb-6">
              Seleccioná una opción para seguir.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg mb-3"
          >
            Nuevo Reporte
          </button>

          <button
            onClick={handleReset}
            className="w-full bg-gray-600 text-white py-4 rounded-xl font-semibold hover:bg-gray-700 transition-all shadow-lg"
          >
            0 - Finalizar
          </button>
        </div>
      </div>
    );
  }

  // PANTALLA: Número de trámite
  if (currentScreen === 'tramite-number') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Info size={48} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              ℹ️ El número de trámite asignado es N° {tramiteNumber}.
            </h2>
            <p className="text-gray-700 font-medium">
              Nuestro equipo está trabajando en ello, en 24hs daremos una solución
            </p>
          </div>
        </div>
      </div>
    );
  }

  // PANTALLA: Confirmación de envío
  if (currentScreen === 'confirmation') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={48} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ✅ Tu trámite fue registrado con éxito.
            </h2>
            <p className="text-gray-600 mb-2">
              En unos minutos recibirás aquí mismo el número de trámite asignado.
            </p>
            <p className="text-gray-600 font-medium">
              Por favor, aguardá este mensaje antes de continuar con nuevas consultas.
            </p>
          </div>

          <button
            onClick={() => {
              setCurrentScreen('tramite-number');
              setTimeout(() => setCurrentScreen('final-menu'), 3000);
            }}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Info size={20} />
            Consultar Número de Trámite
          </button>
        </div>
      </div>
    );
  }

  // PANTALLA: Formulario de Escape
  if (currentScreen === 'escape-form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-emerald-600 text-white rounded-t-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <div className="text-xs bg-emerald-500 px-2 py-1 rounded-full inline-block mb-1">
                    Aguas Cordobesas
                  </div>
                  <div className="font-bold text-lg">Reporte de Escape</div>
                </div>
              </div>
              <div className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                BOT
              </div>
            </div>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl p-6">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-xl p-4 mb-6">
              <h3 className="text-sm font-bold text-gray-800">
                Podrás informar una pérdida de agua potable, está perdida puede ser por robo de medidor o la rotura de un caño de distribución de agua. Recordá que es responsabilidad de Aguas Cordobesas la cañería que va del medidor a la calle y se une con la distribución troncal.
              </h3>
            </div>

            <InputField
              icon={Gauge}
              label="Número de unidad de facturación del inmueble (6 dígitos)"
              value={formData.unidad}
              name="unidad"
              onChange={handleChange}
              error={errors.unidad}
              placeholder="Ej: 123456"
            />

            <TextAreaField
              icon={MapPin}
              label="Descripción de la ubicación y/o detalles adicionales"
              value={formData.descripcion}
              name="descripcion"
              onChange={handleChange}
              error={errors.descripcion}
              placeholder="Ingrese detalles sobre la ubicación..."
            />

            <DropdownField
              icon={Camera}
              label="¿Tendrías una foto para enviarnos?"
              value={formData.foto}
              name="foto"
              onChange={handleChange}
              error={errors.foto}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />

            {formData.foto === '0_SI' && (
              <div className="mb-4 bg-blue-50 border-l-4 border-blue-500 rounded-xl p-4">
                <p className="text-sm font-semibold text-blue-800 flex items-center gap-2">
                  <Camera size={18} />
                  Por favor, envía tu foto a través del chat de WhatsApp.
                </p>
              </div>
            )}

            {formData.foto === '1_NO' && (
              <>
                <DropdownField
                  icon={MapPin}
                  label="Lugar del escape"
                  value={formData.lugarEscape}
                  name="lugarEscape"
                  onChange={handleChange}
                  error={errors.lugarEscape}
                  options={[
                    { id: '0_Calzada', title: 'Calzada' },
                    { id: '1_Vereda', title: 'Vereda' }
                  ]}
                />
                <DropdownField
                  icon={MapPin}
                  label="Tipo de lugar"
                  value={formData.tipoLugar}
                  name="tipoLugar"
                  onChange={handleChange}
                  error={errors.tipoLugar}
                  options={[
                    { id: '0_Tierra', title: 'Tierra' },
                    { id: '1_Loseta', title: 'Loseta' },
                    { id: '2_Asfalto', title: 'Asfalto' }
                  ]}
                />
              </>
            )}

            <DropdownField
              icon={Eye}
              label="¿Escape visible?"
              value={formData.escapeVisible}
              name="escapeVisible"
              onChange={handleChange}
              error={errors.escapeVisible}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />

            <DropdownField
              icon={Gauge}
              label="¿Rodo de medidor?"
              value={formData.rodoMedidor}
              name="rodoMedidor"
              onChange={handleChange}
              error={errors.rodoMedidor}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />

            <div className="mb-6">
              <div className={`border-2 rounded-xl p-4 ${errors.validacion ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50'}`}>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.validacion}
                    onChange={(e) => handleChange('validacion', e.target.checked)}
                    className="mt-1 w-5 h-5 text-emerald-600 rounded focus:ring-2 focus:ring-emerald-500"
                  />
                  <span className="text-sm text-gray-700 font-medium">
                    <span className="text-red-500">* </span>
                    Ratifico la ubicación de la pérdida que indico precedentemente, con el fin de que la empresa verifique tal situación.
                  </span>
                </label>
                {errors.validacion && (
                  <p className="text-red-500 text-xs mt-2 ml-8 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.validacion}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Enviar
              </button>

              <button
                onClick={() => setCurrentScreen('solicitudes-tecnicas')}
                className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <ArrowLeft size={18} />
                Volver
              </button>
            </div>

            <p className="text-center text-xs text-gray-500 mt-4">
              Completar y enviar datos del escape
            </p>
          </div>

          <div className="mt-6 bg-white rounded-2xl shadow-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">📊 Información del Flow</h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <div><span className="font-semibold">Versión:</span> 7.2</div>
              <div><span className="font-semibold">Pantallas:</span> 4</div>
              <div className="col-span-2"><span className="font-semibold">Campos requeridos:</span> Todos</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  // PANTALLA: Formulario de Escape2
  if (currentScreen === 'escape-form2') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-emerald-600 text-white rounded-t-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <div className="text-xs bg-emerald-500 px-2 py-1 rounded-full inline-block mb-1">
                    Aguas Cordobesas
                  </div>
                  <div className="font-bold text-lg">Reporte de Escape</div>
                </div>
              </div>
              <div className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                BOT
              </div>
            </div>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl p-6">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-xl p-4 mb-6">
              <h3 className="text-sm font-bold text-gray-800">
                Podrás informar una pérdida de agua potable, está perdida puede ser por robo de medidor o la rotura de un caño de distribución de agua. Recordá que es responsabilidad de Aguas Cordobesas la cañería que va del medidor a la calle y se une con la distribución troncal.
              </h3>
            </div>

            <InputField
              icon={Gauge}
              label="Escribir ubicacion y/o compartir ubicacion de la perdida"
              value={formData.unidad}
              name="unidad"
              onChange={handleChange}
              error={errors.unidad}
              placeholder="Ej: Colon 1234"
            />

            <TextAreaField
              icon={MapPin}
              label="Descripción de la ubicación y/o detalles adicionales"
              value={formData.descripcion}
              name="descripcion"
              onChange={handleChange}
              error={errors.descripcion}
              placeholder="Ingrese detalles sobre la ubicación..."
            />

            <DropdownField
              icon={Camera}
              label="¿Tendrías una foto para enviarnos?"
              value={formData.foto}
              name="foto"
              onChange={handleChange}
              error={errors.foto}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />

            {formData.foto === '0_SI' && (
              <div className="mb-4 bg-blue-50 border-l-4 border-blue-500 rounded-xl p-4">
                <p className="text-sm font-semibold text-blue-800 flex items-center gap-2">
                  <Camera size={18} />
                  Por favor, envía tu foto a través del chat de WhatsApp.
                </p>
              </div>
            )}

            {formData.foto === '1_NO' && (
              <>
                <DropdownField
                  icon={MapPin}
                  label="Lugar del escape"
                  value={formData.lugarEscape}
                  name="lugarEscape"
                  onChange={handleChange}
                  error={errors.lugarEscape}
                  options={[
                    { id: '0_Calzada', title: 'Calzada' },
                    { id: '1_Vereda', title: 'Vereda' }
                  ]}
                />
                <DropdownField
                  icon={MapPin}
                  label="Tipo de lugar"
                  value={formData.tipoLugar}
                  name="tipoLugar"
                  onChange={handleChange}
                  error={errors.tipoLugar}
                  options={[
                    { id: '0_Tierra', title: 'Tierra' },
                    { id: '1_Loseta', title: 'Loseta' },
                    { id: '2_Asfalto', title: 'Asfalto' }
                  ]}
                />
              </>
            )}

            <DropdownField
              icon={Eye}
              label="¿Escape visible?"
              value={formData.escapeVisible}
              name="escapeVisible"
              onChange={handleChange}
              error={errors.escapeVisible}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />

            <DropdownField
              icon={Gauge}
              label="¿Rodo de medidor?"
              value={formData.rodoMedidor}
              name="rodoMedidor"
              onChange={handleChange}
              error={errors.rodoMedidor}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />

            <div className="mb-6">
              <div className={`border-2 rounded-xl p-4 ${errors.validacion ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50'}`}>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.validacion}
                    onChange={(e) => handleChange('validacion', e.target.checked)}
                    className="mt-1 w-5 h-5 text-emerald-600 rounded focus:ring-2 focus:ring-emerald-500"
                  />
                  <span className="text-sm text-gray-700 font-medium">
                    <span className="text-red-500">* </span>
                    Ratifico la ubicación de la pérdida que indico precedentemente, con el fin de que la empresa verifique tal situación.
                  </span>
                </label>
                {errors.validacion && (
                  <p className="text-red-500 text-xs mt-2 ml-8 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.validacion}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Enviar
              </button>

              <button
                onClick={() => setCurrentScreen('solicitudes-tecnicas')}
                className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <ArrowLeft size={18} />
                Volver
              </button>
            </div>

            <p className="text-center text-xs text-gray-500 mt-4">
              Completar y enviar datos del escape
            </p>
          </div>

          <div className="mt-6 bg-white rounded-2xl shadow-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">📊 Información del Flow</h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <div><span className="font-semibold">Versión:</span> 7.2</div>
              <div><span className="font-semibold">Pantallas:</span> 4</div>
              <div className="col-span-2"><span className="font-semibold">Campos requeridos:</span> Todos</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  // PANTALLA: Formulario de Escape con tramite en curso
  if (currentScreen === 'escape-form3') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-emerald-600 text-white rounded-t-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <div className="text-xs bg-emerald-500 px-2 py-1 rounded-full inline-block mb-1">
                    Aguas Cordobesas
                  </div>
                  <div className="font-bold text-lg">Reporte de Escape</div>
                </div>
              </div>
              <div className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                BOT
              </div>
            </div>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl p-6">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-xl p-4 mb-6">
              <h3 className="text-sm font-bold text-gray-800">
Ya tenemos registrado una pérdida para esta Unidad de Facturación con el numero de tramite N° 123456. Nuestro equipo se encuentra trabajando en ello, en 24 hs daremos una solución              </h3>
            </div>


            <div className="space-y-3">
              <button
                onClick={() => setCurrentScreen('solicitudes-tecnicas')}
                className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <ArrowLeft size={18} />
                Volver
              </button>
            </div>
            <p className="text-center text-xs text-gray-500 mt-4">
              Completar y enviar datos del escape
            </p>
          </div>

          <div className="mt-6 bg-white rounded-2xl shadow-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">📊 Información del Flow</h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <div><span className="font-semibold">Versión:</span> 7.2</div>
              <div><span className="font-semibold">Pantallas:</span> 4</div>
              <div className="col-span-2"><span className="font-semibold">Campos requeridos:</span> Todos</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PANTALLA: Formulario de Aviso de Baja Presion
  if (currentScreen === 'Baja_presion-form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-emerald-600 text-white rounded-t-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <div className="text-xs bg-emerald-500 px-2 py-1 rounded-full inline-block mb-1">
                    Aguas Cordobesas
                  </div>
                  <div className="font-bold text-lg">Reporte de Baja presion / Falta de Agua</div>
                </div>
              </div>
              <div className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                BOT
              </div>
            </div>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl p-6">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-xl p-4 mb-6">
              <h3 className="text-sm font-bold text-gray-800">
Necesitamos que verifiques el correcto pago de las facturas mensuales, descartando la posibilidad de interrupción del servicio debido a la mora en el pago de las mismas. 
Recuerde que todos los inmueble deben contar con una reserva de agua para 24 horas.               </h3>
            </div>

            <InputField
              icon={Gauge}
              label="Número de unidad de facturación del inmueble (6 dígitos)"
              value={formData.unidad}
              name="unidad"
              onChange={handleChange}
              error={errors.unidad}
              placeholder="Ej: 123456"
            />

             <DropdownField
              icon={FileText}
              label="Ingresa tu direccion de correo electronico"
              value={formData.correo}
              name="correo"
              onChange={handleChange}
              error={errors.correo}
              placeholder="Ej: prueba@correo.com"
            />

            <TextAreaField
              icon={FileText}
              label="Descripción de la ubicación y/o detalles adicionales"
              value={formData.descripcion}
              name="descripcion"
              onChange={handleChange}
              error={errors.descripcion}
              placeholder="Ingrese detalles sobre la ubicación..."
            />
                        <DropdownField
              icon={FileText}
              label="Ingrese el motivo de la consulta"
              value={formData.motivo}
              name="motivo"
              onChange={handleChange}
              error={errors.motivo}
              options={[
                { id: '0_BJ', title: 'Baja Presión' },
                { id: '1_FS', title: 'Falta de Suministro' }
              ]}
            />
                        <DropdownField
              icon={FileText}
              label="¿Verifico llame maestra en vereda?"
              value={formData.llave}
              name="llave"
              onChange={handleChange}
              error={errors.llave}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />
                        <DropdownField
              icon={Droplet}
              label="¿Posee tanque domiciliario?"
              value={formData.tanque}
              name="tanque"
              onChange={handleChange}
              error={errors.tanque}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />
            <DropdownField
              icon={Camera}
              label="¿Tendrías una foto para enviarnos?"
              value={formData.foto}
              name="foto"
              onChange={handleChange}
              error={errors.foto}
              options={[
                { id: '0_SI', title: 'SI' },
                { id: '1_NO', title: 'NO' }
              ]}
            />


            <div className="mb-6">
              <div className={`border-2 rounded-xl p-4 ${errors.validacion ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50'}`}>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.validacion}
                    onChange={(e) => handleChange('validacion', e.target.checked)}
                    className="mt-1 w-5 h-5 text-emerald-600 rounded focus:ring-2 focus:ring-emerald-500"
                  />
                  <span className="text-sm text-gray-700 font-medium">
                    <span className="text-red-500">* </span>
Ratifico el domicilio del reclamo indicado precedentemente y declaro que las características descriptas corresponden al punto de abastecimiento del servicio.                  </span>
                </label>
                {errors.validacion && (
                  <p className="text-red-500 text-xs mt-2 ml-8 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.validacion}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Enviar
              </button>

              <button
                onClick={() => setCurrentScreen('solicitudes-tecnicas')}
                className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <ArrowLeft size={18} />
                Volver
              </button>
            </div>

            <p className="text-center text-xs text-gray-500 mt-4">
              Completar y enviar datos del aviso
            </p>
          </div>

        </div>
      </div>
    );
  }
  
  return null;
}