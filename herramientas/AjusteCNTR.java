// JDemetra+ 2.2.6. Ejecutar desde la raíz según README.md.
import ec.satoolkit.algorithm.implementation.TramoSeatsProcessingFactory;
import ec.satoolkit.tramoseats.TramoSeatsSpecification;
import ec.tstoolkit.modelling.DefaultTransformationType;
import ec.tstoolkit.modelling.arima.PreprocessingModel;
import ec.tstoolkit.modelling.arima.tramo.EasterSpec;
import ec.tstoolkit.timeseries.calendars.TradingDaysType;
import ec.tstoolkit.timeseries.simplets.*;
import java.nio.file.*;
import java.util.*;

public class AjusteCNTR {
  public static void main(String[] args) throws Exception {
    double[] y=Files.lines(Path.of(args[0])).skip(1).mapToDouble(s->Double.parseDouble(s.split(",")[1])).toArray();
    boolean diagnostico=args.length>1&&args[1].equals("diagnostico");
    if(!diagnostico)System.out.println("modo,fin,atipicos,m5,m4,m3,m2,m1,m0");
    for(int modo=0;modo<6;modo++)for(int n=73;n<=y.length;n++){
      var spec=TramoSeatsSpecification.RSA1.clone();
      var tramo=spec.getTramoSpecification();
      tramo.getTransform().setFunction(DefaultTransformationType.Log);
      if(modo<3)tramo.getOutliers().clearTypes();
      var cal=tramo.getRegression().getCalendar();
      if(modo%3>0){
        var td=cal.getTradingDays();
        td.setTradingDaysType(TradingDaysType.WorkingDays);
        td.setLeapYear(true);
        td.setTest(false);
      }
      if(modo%3==2){
        var e=cal.getEaster();
        e.setOption(EasterSpec.Type.Standard);
        e.setDuration(6);
        e.setTest(false);
      }
      var ts=new TsData(TsFrequency.Quarterly,2002,0,Arrays.copyOf(y,n),false);
      var resultado=TramoSeatsProcessingFactory.process(ts,spec);
      var sa=resultado.getData("sa",TsData.class);
      var pre=resultado.get("preprocessing",PreprocessingModel.class);
      if(sa==null || pre==null || sa.getLength()!=n)throw new IllegalStateException(modo+" "+n);
      if(diagnostico){
        // Una línea por especificación y cierre. Se conservan las innovaciones y la SA del mismo corte.
        System.out.println("["+modo+","+n+","+Arrays.toString(pre.getFullResiduals().internalStorage())+","+Arrays.toString(sa.internalStorage())+"]");
        continue;
      }
      var lista=new StringJoiner(" ");
      for(var o:pre.description.getOutliers()){
        var p=new TsPeriod(TsFrequency.Quarterly,o.getPosition());
        lista.add(o.getCode()+"-"+p.getYear()+"T"+(p.getPosition()+1));
      }
      if(n==y.length)System.err.println(modo+" "+pre.description.getSpecification()+" "+pre.description.getTransformation()+" "+pre.description.getOrderedVariables().stream().map(v->v.getVariable().getClass().getSimpleName()).toList()+" "+lista);
      System.out.print(modo+","+n+","+lista);
      for(int i=n-6;i<n;i++)System.out.printf(Locale.ROOT,",%.6f",sa.get(i));
      System.out.println();
    }
  }
}
