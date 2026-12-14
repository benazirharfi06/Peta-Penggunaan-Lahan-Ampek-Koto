var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Tutupan_lahan_1 = new ol.format.GeoJSON();
var features_Tutupan_lahan_1 = format_Tutupan_lahan_1.readFeatures(json_Tutupan_lahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tutupan_lahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupan_lahan_1.addFeatures(features_Tutupan_lahan_1);
var lyr_Tutupan_lahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupan_lahan_1, 
                style: style_Tutupan_lahan_1,
                popuplayertitle: 'Tutupan_lahan',
                interactive: true,
    title: 'Tutupan_lahan<br />\
    <img src="styles/legend/Tutupan_lahan_1_0.png" /> empang<br />\
    <img src="styles/legend/Tutupan_lahan_1_1.png" /> hutan<br />\
    <img src="styles/legend/Tutupan_lahan_1_2.png" /> kebun campuran<br />\
    <img src="styles/legend/Tutupan_lahan_1_3.png" /> ladang<br />\
    <img src="styles/legend/Tutupan_lahan_1_4.png" /> padang rumput<br />\
    <img src="styles/legend/Tutupan_lahan_1_5.png" /> permukiman<br />\
    <img src="styles/legend/Tutupan_lahan_1_6.png" /> sawah<br />\
    <img src="styles/legend/Tutupan_lahan_1_7.png" /> sungai<br />\
    <img src="styles/legend/Tutupan_lahan_1_8.png" /> tanah kosong<br />\
    <img src="styles/legend/Tutupan_lahan_1_9.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_Tutupan_lahan_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_Tutupan_lahan_1];
lyr_Tutupan_lahan_1.set('fieldAliases', {'id': 'id', 'jenis_tutu': 'jenis_tutu', 'nilai_cp': 'nilai_cp', });
lyr_Tutupan_lahan_1.set('fieldImages', {'id': 'TextEdit', 'jenis_tutu': 'TextEdit', 'nilai_cp': 'TextEdit', });
lyr_Tutupan_lahan_1.set('fieldLabels', {'id': 'no label', 'jenis_tutu': 'no label', 'nilai_cp': 'no label', });
lyr_Tutupan_lahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});